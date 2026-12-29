import java.io.*;
import java.util.*;

enum Day {
    MON, TUE, WED, THU, FRI, SAT, SUN;

    int opens() { return 0; } // TODO

    int closes() { return 0; }

    int hoursOpen() { return 0; }

    boolean isOpenAt(int hour) { return false; }

    Day next() { return this; }
}

class Shop {
    void holiday(Day day) {}

    boolean isOpen(Day day, int hour) { return false; }

    int hoursAWeek() { return 0; }

    int waitFrom(Day day, int hour) { return 0; }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Shop> shops = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next();
            Shop shop = shops.get(name);
            switch (command) {
                case "day" -> {
                    Day day = Day.valueOf(name);
                    out.append(day.opens()).append(' ').append(day.closes()).append(' ')
                        .append(day.hoursOpen()).append(' ').append(day.next().name()).append('\n');
                }
                case "new" -> shops.put(name, new Shop());
                case "holiday" -> shop.holiday(Day.valueOf(in.next()));
                case "week" -> out.append(shop.hoursAWeek()).append('\n');
                case "open" -> out.append(shop.isOpen(Day.valueOf(in.next()), in.nextInt()) ? "yes\n" : "no\n");
                default -> out.append(shop.waitFrom(Day.valueOf(in.next()), in.nextInt())).append('\n');
            }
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
