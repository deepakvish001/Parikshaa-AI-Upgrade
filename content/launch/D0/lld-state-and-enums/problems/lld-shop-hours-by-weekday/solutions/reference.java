import java.io.*;
import java.util.*;

enum Day {
    MON(9, 20), TUE(9, 20), WED(9, 14), THU(9, 20), FRI(9, 21), SAT(10, 22), SUN(0, 0);

    private final int opens, closes;

    Day(int opens, int closes) {
        this.opens = opens;
        this.closes = closes;
    }

    int opens() { return opens; }

    int closes() { return closes; }

    int hoursOpen() { return closes - opens; }

    boolean isOpenAt(int hour) { return opens <= hour && hour < closes; }

    Day next() { return values()[(ordinal() + 1) % values().length]; }
}

class Shop {
    private final Set<Day> holidays = EnumSet.noneOf(Day.class);

    void holiday(Day day) { holidays.add(day); }

    boolean isOpen(Day day, int hour) { return !holidays.contains(day) && day.isOpenAt(hour); }

    int hoursAWeek() {
        int sum = 0;
        for (Day day : Day.values()) if (!holidays.contains(day)) sum += day.hoursOpen();
        return sum;
    }

    int waitFrom(Day day, int hour) {
        for (int wait = 0; wait < 8 * 24; wait++) {
            if (isOpen(day, hour)) return wait;
            hour++;
            if (hour == 24) {
                day = day.next();
                hour = 0;
            }
        }
        return -1;
    }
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
