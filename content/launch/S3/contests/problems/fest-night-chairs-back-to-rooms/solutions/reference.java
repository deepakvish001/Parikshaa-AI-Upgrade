import java.io.*;
import java.util.*;

public class Main {
    // One chair went from fromRoom[i] to toRoom[i]. Return the fewest minutes to restore every room.
    static long carryMinutes(int[] fromRoom, int[] toRoom) {
        TreeMap<Integer, Integer> balance = new TreeMap<>();
        for (int i = 0; i < fromRoom.length; i++) {
            balance.merge(fromRoom[i], -1, Integer::sum);
            balance.merge(toRoom[i], 1, Integer::sum);  // viz: move
        }
        TreeMap<Integer, Integer> extra = new TreeMap<>(), missing = new TreeMap<>();
        long total = 0;
        for (Map.Entry<Integer, Integer> entry : balance.entrySet()) {
            int level = entry.getKey() / 100, change = entry.getValue();
            if (change > 0) {
                extra.merge(level, change, Integer::sum);
                total += change;
            } else if (change < 0) {
                missing.merge(level, -change, Integer::sum);
            }
        }
        long same = 0;
        for (Map.Entry<Integer, Integer> entry : extra.entrySet()) same += Math.min(entry.getValue(), missing.getOrDefault(entry.getKey(), 0));
        return 3 * total - 2 * same;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] fromRoom = new int[n], toRoom = new int[n];
        for (int i = 0; i < n; i++) {
            fromRoom[i] = in.nextInt();
            toRoom[i] = in.nextInt();
        }
        System.out.println(carryMinutes(fromRoom, toRoom));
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
