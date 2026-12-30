import java.io.*;
import java.util.*;

class Design {
    final long busyServers, quietServers, hotDays, backupEvery;

    Design(long busyServers, long quietServers, long hotDays, long backupEvery) {
        this.busyServers = busyServers;
        this.quietServers = quietServers;
        this.hotDays = hotDays;
        this.backupEvery = backupEvery;
    }
}

/** The app as it is. Every name is the one in the statement. */
class Need {
    long busy_hours, busy_rate, quiet_rate, server_rps, gb_a_day, kept_days, opens, slow_percent, backup_days, lose_hours;
    long server_hour, cold_gb, hot_gb, fetch, backup_price, max_changes;
    long[][] ages; // rows of days, percent
    Design now; // today's design
}

class Planner {
    /** The new design, or null when no design holds every need. */
    static Design trim(Need need) {
        long[] now = {need.now.busyServers, need.now.quietServers, need.now.hotDays, need.now.backupEvery};
        long old = Simulator.simulate(need, need.now).bill, room = 70 * need.server_rps;
        long[][] tries = {
            {1 + (need.busy_rate * 100 + room - 1) / room},
            {1 + (need.quiet_rate * 100 + room - 1) / room},
            Arrays.stream(need.ages).mapToLong(row -> row[0]).toArray(),
            {need.lose_hours},
        };
        List<long[]> savings = new ArrayList<>(); // of each number: the most it saves, its place, its new value
        for (int place = 0; place < 4; place++) {
            long[] best = {0, place, now[place]};
            for (long value : tries[place]) {
                Design design = with(now, place, value);
                Map<String, Boolean> held = Simulator.report(need, design);
                if (!held.getOrDefault("door", false) || !held.get("photos") || !held.get("backups")) continue;
                long saved = old - Simulator.simulate(need, design).bill;
                if (saved > best[0]) best = new long[] {saved, place, value};
            }
            savings.add(best);
        }
        savings.sort((a, b) -> Long.compare(b[0], a[0]));
        for (long[] best : savings.subList(0, (int) need.max_changes)) now[(int) best[1]] = best[2];
        Design design = new Design(now[0], now[1], now[2], now[3]);
        return Simulator.report(need, design).containsValue(false) ? null : design;
    }

    private static Design with(long[] now, int place, long value) {
        long[] d = now.clone();
        d[place] = value;
        return new Design(d[0], d[1], d[2], d[3]);
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    boolean door;
    long slow, bill;
}

class Simulator {
    /** Whether the servers left after a loss carry the load, the slow opens and the month's bill. All whole numbers. */
    static Result simulate(Need need, Design d) {
        long busy = d.busyServers, quiet = d.quietServers;
        long room = 70 * need.server_rps; // what one server may carry, times 100
        Result m = new Result();
        m.door = busy > 1 && quiet > 1 && need.busy_rate * 100 <= (busy - 1) * room && need.quiet_rate * 100 <= (quiet - 1) * room;
        long hot = Math.min(d.hotDays, need.kept_days), fast = 0;
        for (long[] row : need.ages) if (row[0] <= hot) fast = Math.max(fast, row[1]);
        m.slow = 100 - fast;
        long hours = busy * need.busy_hours + quiet * (24 - need.busy_hours);
        long backups = (24 * need.backup_days + d.backupEvery - 1) / d.backupEvery;
        m.bill = hours * 30 * need.server_hour + need.gb_a_day * (hot * need.hot_gb + (need.kept_days - hot) * need.cold_gb);
        m.bill += need.opens * m.slow / 100 * need.fetch + backups * need.backup_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (!inside(d.busyServers, 1, 500) || !inside(d.quietServers, 1, 500) || !inside(d.hotDays, 0, 365) || !inside(d.backupEvery, 1, 24)) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        Design now = need.now;
        int changes = 0;
        if (d.busyServers != now.busyServers) changes++;
        if (d.quietServers != now.quietServers) changes++;
        if (d.hotDays != now.hotDays) changes++;
        if (d.backupEvery != now.backupEvery) changes++;
        out.put("door", m.door);
        out.put("photos", m.slow <= need.slow_percent);
        out.put("backups", d.backupEvery <= need.lose_hours);
        out.put("changes", changes <= need.max_changes);
        out.put("cost", m.bill <= 2 * simulate(need, now).bill / 3);
        return out;
    }

    private static boolean inside(long x, long low, long high) { return low <= x && x <= high; }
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
        n.busy_hours = j.num("busy_hours");
        n.busy_rate = j.num("busy_rate");
        n.quiet_rate = j.num("quiet_rate");
        n.server_rps = j.num("server_rps");
        n.gb_a_day = j.num("gb_a_day");
        n.kept_days = j.num("kept_days");
        n.opens = j.num("opens");
        n.slow_percent = j.num("slow_percent");
        n.backup_days = j.num("backup_days");
        n.lose_hours = j.num("lose_hours");
        n.server_hour = j.num("server_hour");
        n.cold_gb = j.num("cold_gb");
        n.hot_gb = j.num("hot_gb");
        n.fetch = j.num("fetch");
        n.backup_price = j.num("backup_price");
        n.max_changes = j.num("max_changes");
        n.ages = j.list("ages").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
        Json now = j.get("now");
        n.now = new Design(now.num("busy_servers"), now.num("quiet_servers"), now.num("hot_days"), now.num("backup_every"));
        return n;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(in.readLine().trim());
        while (t-- > 0) {
            Need need = read(Json.read(in.readLine()));
            Design d = Planner.trim(need);
            if (d == null) {
                System.out.println("null\nno design");
                continue;
            }
            System.out.println("{\"busy_servers\": " + d.busyServers + ", \"quiet_servers\": " + d.quietServers
                + ", \"hot_days\": " + d.hotDays + ", \"backup_every\": " + d.backupEvery + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
