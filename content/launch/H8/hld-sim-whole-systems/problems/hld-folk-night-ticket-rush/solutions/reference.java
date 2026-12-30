import java.io.*;
import java.util.*;

/** What the sale must reach. Every name is the one in the statement. */
class Need {
    long seats, crowd, goal, late_max, quit_every, per_door, per_slot, door_price, slot_price, budget;
    int by, form_min;
    int[] down; // a, b
}

class Design {
    final long doors;
    final int hold;
    final long slots;

    Design(long doors, int hold, long slots) {
        this.doors = doors;
        this.hold = hold;
        this.slots = slots;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        long minutes = 0; // in which somebody can pay
        for (int m = need.form_min; m < need.by; m++) if (!Simulator.bankDown(need, m)) minutes++;
        long entries = need.goal + (need.goal - 1) / (need.quit_every - 1); // so many must come in for goal payers
        if (minutes == 0 || entries > need.crowd) return null;
        long fewestDoors = up(entries, (need.by - need.form_min) * need.per_door);
        long fewestSlots = up(need.goal, minutes * need.per_slot);
        for (long doors = fewestDoors; doors <= 40; doors++) {
            for (long slots = fewestSlots; slots <= 40; slots++) {
                if (doors * need.door_price + slots * need.slot_price > need.budget) break;
                for (int hold = need.form_min + 1; hold <= 20; hold++) {
                    Design design = new Design(doors, hold, slots);
                    if (!Simulator.report(need, design).containsValue(false)) return design;
                }
            }
        }
        return null;
    }

    /** a / b, rounded up. */
    private static long up(long a, long b) { return (a + b - 1) / b; }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long sold, late, cost;
}

class Simulator {
    static boolean bankDown(Need need, int minute) { return need.down[0] <= minute && minute < need.down[0] + need.down[1]; }

    /** The sale minute by minute. A group is all the people let in during one minute. */
    static Result simulate(Need need, Design d) {
        long waiting = need.crowd, free = need.seats, entered = 0;
        long[] payers = new long[need.by], quitters = new long[need.by]; // of each group, those who still hold a seat
        Result m = new Result();
        for (int minute = 0; minute < need.by; minute++) {
            int old = minute - d.hold;
            if (old >= 0) { // 1. holds end
                free += payers[old] + quitters[old];
                m.late += payers[old];
                payers[old] = quitters[old] = 0;
            }
            long group = Math.min(d.doors * need.per_door, Math.min(waiting, free)); // 2. doors
            waiting -= group;
            free -= group;
            quitters[minute] = (entered + group) / need.quit_every - entered / need.quit_every;
            payers[minute] = group - quitters[minute];
            entered += group;
            long canPay = bankDown(need, minute) ? 0 : d.slots * need.per_slot;
            for (int g = Math.max(0, old + 1); g <= minute - need.form_min; g++) { // 3. and 4. the line, oldest group first
                long paid = Math.min(canPay, payers[g]);
                payers[g] -= paid;
                canPay -= paid;
                m.sold += paid;
            }
        }
        m.cost = d.doors * need.door_price + d.slots * need.slot_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.doors < 1 || d.doors > 40 || d.hold < 1 || d.hold > 20 || d.slots < 1 || d.slots > 40) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("sold", m.sold >= need.goal);
        out.put("late", m.late <= need.late_max);
        out.put("cost", m.cost <= need.budget);
        return out;
    }
}

// One line of JSON: need.num("reads"), need.text("name"), need.list("pages"), and page.at(0).num() inside a list.
class Json {
    private final Object value;

    private Json(Object value) { this.value = value; }

    static Json read(String line) { return new Json(new Reader(line).value()); }

    boolean isNull() { return value == null; }
    boolean isText() { return value instanceof String; }
    long num() { return (Long) value; }
    String text() { return (String) value; }
    boolean yes() { return (Boolean) value; }
    @SuppressWarnings("unchecked")
    List<Json> list() { return (List<Json>) value; }
    @SuppressWarnings("unchecked")
    Map<String, Json> map() { return (Map<String, Json>) value; }
    Json at(int i) { return list().get(i); }
    boolean has(String name) { return map().containsKey(name); }
    Json get(String name) { return map().get(name); }
    long num(String name) { return get(name).num(); }
    String text(String name) { return get(name).text(); }
    List<Json> list(String name) { return get(name).list(); }

    private static class Reader {
        private final String s;
        private int i = 0;

        Reader(String s) { this.s = s; }

        private boolean skip(char c) {
            while (i < s.length() && s.charAt(i) == ' ') i++;
            if (i < s.length() && s.charAt(i) == c) { i++; return true; }
            return false;
        }

        private String word() {
            StringBuilder out = new StringBuilder();
            while (s.charAt(i) != '"') {
                char c = s.charAt(i++);
                if (c == '\\') {
                    c = s.charAt(i++);
                    if (c == 'n') c = '\n';
                    if (c == 'u') { c = (char) Integer.parseInt(s.substring(i, i + 4), 16); i += 4; }
                }
                out.append(c);
            }
            i++;
            return out.toString();
        }

        Object value() {
            if (skip('{')) {
                Map<String, Json> map = new LinkedHashMap<>();
                while (!skip('}')) {
                    skip(',');
                    skip('"');
                    String name = word();
                    skip(':');
                    map.put(name, new Json(value()));
                }
                return map;
            }
            if (skip('[')) {
                List<Json> list = new ArrayList<>();
                while (!skip(']')) {
                    skip(',');
                    list.add(new Json(value()));
                }
                return list;
            }
            if (skip('"')) return word();
            int from = i;
            while (i < s.length() && ",]} ".indexOf(s.charAt(i)) < 0) i++;
            String t = s.substring(from, i);
            return t.equals("null") ? null : t.equals("true") || t.equals("false") ? (Object) t.equals("true") : (Object) Long.parseLong(t);
        }
    }
}

public class Main {
    static Need read(Json j) {
        Need n = new Need();
        n.seats = j.num("seats");
        n.crowd = j.num("crowd");
        n.goal = j.num("goal");
        n.late_max = j.num("late_max");
        n.quit_every = j.num("quit_every");
        n.per_door = j.num("per_door");
        n.per_slot = j.num("per_slot");
        n.door_price = j.num("door_price");
        n.slot_price = j.num("slot_price");
        n.budget = j.num("budget");
        n.by = (int) j.num("by");
        n.form_min = (int) j.num("form_min");
        n.down = j.list("down").stream().mapToInt(x -> (int) x.num()).toArray();
        return n;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(in.readLine().trim());
        while (t-- > 0) {
            Need need = read(Json.read(in.readLine()));
            Design d = Planner.plan(need);
            if (d == null) {
                System.out.println("null\nno design");
                continue;
            }
            System.out.println("{\"doors\": " + d.doors + ", \"hold\": " + d.hold + ", \"slots\": " + d.slots + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
