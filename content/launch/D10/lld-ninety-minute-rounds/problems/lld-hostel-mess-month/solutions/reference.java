import java.io.*;
import java.util.*;

interface Plan {
    int cost(int price);
}

class Leave {
    final int from, to;

    Leave(int from, int to) {
        this.from = from;
        this.to = to;
    }

    boolean holds(int day) { return from <= day && day <= to; }
}

class Member {
    private final Plan plan;
    private final int since;
    private final List<Leave> leaves = new ArrayList<>();

    Member(Plan plan, int since) {
        this.plan = plan;
        this.since = since;
    }

    int cost(int price) { return plan.cost(price); }

    Leave leaveOn(int day) {
        for (Leave x : leaves) if (x.holds(day)) return x;
        return null;
    }

    boolean eats(int day) { return day >= since && leaveOn(day) == null; }

    boolean clashes(int from, int to) {
        for (Leave x : leaves) if (x.from <= to && from <= x.to) return true;
        return false;
    }

    void addLeave(int from, int to) { leaves.add(new Leave(from, to)); }

    void cutLeave(int today, int least) {
        Leave leave = leaveOn(today);
        leaves.remove(leave);
        if (today - leave.from >= least) addLeave(leave.from, today - 1);
    }
}

class Served {
    final int day, price;
    final String dish;

    Served(int day, String dish, int price) {
        this.day = day;
        this.dish = dish;
        this.price = price;
    }
}

class Mess {
    private final int days, least;
    private int today = 1;
    private final Map<String, Integer> prices = new LinkedHashMap<>();
    private final Map<String, Member> members = new LinkedHashMap<>();
    private final Map<Integer, String> menu = new HashMap<>();
    private final Map<Integer, Map<String, String>> votes = new HashMap<>();
    private final List<Served> served = new ArrayList<>();

    Mess(int days, int least) {
        this.days = days;
        this.least = least;
    }

    private boolean open(int day) { return today <= day && day <= days; }

    boolean addDish(String dish, int price) { return prices.putIfAbsent(dish, price) == null; }

    boolean setPrice(String dish, int price) { return prices.replace(dish, price) != null; }

    boolean join(String student, Plan plan) {
        return members.putIfAbsent(student, new Member(plan, today)) == null;
    }

    boolean setMenu(int day, String dish) {
        if (!prices.containsKey(dish) || !open(day)) return false;
        menu.put(day, dish);
        return true;
    }

    boolean vote(String student, int day, String dish) {
        if (!members.containsKey(student) || !prices.containsKey(dish) || !open(day)) return false;
        votes.computeIfAbsent(day, d -> new HashMap<>()).put(student, dish);
        return true;
    }

    String closeVote(int day) {
        if (!open(day)) return "-";
        Map<String, String> cast = votes.remove(day);
        if (cast == null) return "-";
        Map<String, Integer> tally = new HashMap<>();
        for (Map.Entry<String, String> v : cast.entrySet())
            if (members.get(v.getKey()).eats(day)) tally.merge(v.getValue(), 1, Integer::sum);
        String best = "-";
        int most = 0;
        for (String dish : prices.keySet()) {
            int got = tally.getOrDefault(dish, 0);
            if (got > most) {
                most = got;
                best = dish;
            }
        }
        if (most > 0) menu.put(day, best);
        return best;
    }

    String applyLeave(String student, int from, int to) {
        Member member = members.get(student);
        if (member == null) return "unknown";
        if (from < today || from > to || to > days) return "days";
        if (to - from + 1 < least) return "short";
        if (member.clashes(from, to)) return "clash";
        member.addLeave(from, to);
        return "ok";
    }

    boolean comeBack(String student) {
        Member member = members.get(student);
        if (member == null || member.leaveOn(today) == null) return false;
        member.cutLeave(today, least);
        return true;
    }

    int endDay() {
        if (today > days) return -1;
        int day = today++;
        String dish = menu.get(day);
        if (dish == null) return 0;
        served.add(new Served(day, dish, prices.get(dish)));
        int plates = 0;
        for (Member m : members.values()) if (m.eats(day)) plates++;
        return plates;
    }

    List<String> sheet(String student) {
        List<String> rows = new ArrayList<>();
        Member member = members.get(student);
        if (member == null) return rows;
        for (Served s : served)
            if (member.eats(s.day)) rows.add(s.day + ":" + s.dish + ":" + member.cost(s.price));
        return rows;
    }

    int bill(String student) {
        Member member = members.get(student);
        if (member == null) return -1;
        int sum = 0;
        for (Served s : served) if (member.eats(s.day)) sum += member.cost(s.price);
        return sum;
    }
}

// ---- The program around your classes. ----
public class Main {
    static Plan plan(String kind, int n) {
        if (kind.equals("full")) return price -> price;
        if (kind.equals("less")) return price -> price - price * n / 100;
        return price -> Math.min(price, n);
    }

    static String say(boolean b) { return b ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Mess mess = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("mess")) {
                mess = new Mess(in.nextInt(), in.nextInt());
                continue;
            }
            switch (name) {
                case "dish" -> out.append(say(mess.addDish(in.next(), in.nextInt())));
                case "price" -> out.append(say(mess.setPrice(in.next(), in.nextInt())));
                case "join" -> out.append(say(mess.join(in.next(), plan(in.next(), in.nextInt()))));
                case "menu" -> out.append(say(mess.setMenu(in.nextInt(), in.next())));
                case "vote" -> out.append(say(mess.vote(in.next(), in.nextInt(), in.next())));
                case "close" -> out.append(mess.closeVote(in.nextInt()));
                case "leave" -> out.append(mess.applyLeave(in.next(), in.nextInt(), in.nextInt()));
                case "back" -> out.append(say(mess.comeBack(in.next())));
                case "night" -> out.append(mess.endDay());
                case "bill" -> out.append(mess.bill(in.next()));
                default -> {
                    List<String> rows = mess.sheet(in.next());
                    out.append(rows.isEmpty() ? "-" : String.join(" ", rows));
                    rows.clear();
                }
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
