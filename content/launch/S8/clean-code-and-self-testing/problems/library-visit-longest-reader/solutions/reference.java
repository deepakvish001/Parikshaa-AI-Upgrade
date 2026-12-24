import java.io.*;
import java.util.*;

public class Main {
    // kinds[i] is 'I' or 'O'. Return {id, total minutes}, or {0, 0}.
    static long[] longestReader(char[] kinds, int[] times, int[] ids, int close) {
        var inside = new HashMap<Integer, Integer>();
        var total = new HashMap<Integer, Long>();
        for (int i = 0; i < kinds.length; i++) {
            final int member = ids[i];
            if (kinds[i] == 'I') {
                inside.putIfAbsent(member, times[i]);  // viz: enter
                continue;
            }
            var start = inside.remove(member);
            if (start == null) continue;
            total.merge(member, (long) (times[i] - start), Long::sum);  // viz: leave
        }
        for (var entry : inside.entrySet()) {
            total.merge(entry.getKey(), (long) (close - entry.getValue()), Long::sum);  // viz: shut
        }
        long bestId = 0, bestMinutes = 0;
        for (var entry : total.entrySet()) {
            long member = entry.getKey(), minutes = entry.getValue();
            if (minutes > bestMinutes || (minutes == bestMinutes && minutes > 0 && member < bestId)) {
                bestId = member;
                bestMinutes = minutes;
            }
        }
        return new long[] {bestId, bestMinutes};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), close = in.nextInt();
        char[] kinds = new char[n];
        int[] times = new int[n], ids = new int[n];
        for (int i = 0; i < n; i++) {
            kinds[i] = in.next().charAt(0);
            times[i] = in.nextInt();
            ids[i] = in.nextInt();
        }
        long[] best = longestReader(kinds, times, ids, close);
        System.out.println(best[0] + " " + best[1]);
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
