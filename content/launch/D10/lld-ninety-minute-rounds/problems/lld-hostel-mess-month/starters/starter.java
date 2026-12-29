import java.io.*;
import java.util.*;

interface Plan {
    int cost(int price);
}

class Mess {
    Mess(int days, int least) {} // TODO

    boolean addDish(String dish, int price) { return false; }

    boolean setPrice(String dish, int price) { return false; }

    boolean join(String student, Plan plan) { return false; }

    boolean setMenu(int day, String dish) { return false; }

    boolean vote(String student, int day, String dish) { return false; }

    String closeVote(int day) { return ""; }

    String applyLeave(String student, int from, int to) { return ""; }

    boolean comeBack(String student) { return false; }

    int endDay() { return 0; }

    List<String> sheet(String student) { return new ArrayList<>(); }

    int bill(String student) { return 0; }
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
