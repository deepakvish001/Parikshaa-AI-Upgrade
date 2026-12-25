import java.io.*;
import java.util.*;

public class Main {
    static Map<Integer, String> where = new HashMap<>();
    static Map<Integer, Integer> since = new HashMap<>();
    static Map<String, long[]> totals = new HashMap<>();

    // The card enters this station at time t.
    static void checkIn(int card, String station, int t) {
        where.put(card, station);
        since.put(card, t);  // viz: enter
    }

    // The card leaves at this station at time t.
    static void checkOut(int card, String station, int t) {
        long[] total = totals.computeIfAbsent(where.remove(card) + "-" + station, key -> new long[2]);
        total[0] += t - since.remove(card);
        total[1]++;  // viz: leave
    }

    // Return the average ride time from start to end.
    static double average(String start, String end) {
        long[] total = totals.get(start + "-" + end);
        return (double) total[0] / total[1];  // viz: ask
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("avg")) {
                String a = in.next(), b = in.next();
                out.append(average(a, b)).append('\n');
            } else {
                int card = in.nextInt();
                String station = in.next();
                int t = in.nextInt();
                if (op.equals("in")) checkIn(card, station, t);
                else checkOut(card, station, t);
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
