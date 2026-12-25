import java.io.*;
import java.util.*;

public class Main {
    // notes holds {a, b, d}. Return one number per note.
    static long[] pairCounts(int n, long t, int[][] notes) {
        int[] group = new int[n + 1], next = new int[n + 1], last = new int[n + 1], size = new int[n + 1];
        long[] value = new long[n + 1], out = new long[notes.length];
        List<HashMap<Long, Integer>> table = new ArrayList<>(Collections.nCopies(n + 1, (HashMap<Long, Integer>) null));
        for (int i = 0; i <= n; i++) {
            group[i] = i;
            last[i] = i;
            size[i] = 1;
        }
        long pairs = 0;
        for (int step = 0; step < notes.length; step++) {
            int a = notes[step][0], b = notes[step][1];
            int ra = group[a], rb = group[b];
            if (ra != rb) {
                for (int r : new int[] {ra, rb})
                    if (table.get(r) == null) {
                        HashMap<Long, Integer> start = new HashMap<>();
                        start.put(0L, 1);
                        table.set(r, start);
                    }
                long shift = value[a] + notes[step][2] - value[b];
                if (size[ra] < size[rb]) { int s = ra; ra = rb; rb = s; shift = -shift; }
                HashMap<Long, Integer> big = table.get(ra);
                for (Map.Entry<Long, Integer> entry : table.get(rb).entrySet()) {
                    long v = entry.getKey() + shift;
                    pairs += (long) entry.getValue() * big.getOrDefault(v + t, 0);
                    if (t != 0) pairs += (long) entry.getValue() * big.getOrDefault(v - t, 0);
                }
                for (int coin = rb; coin != 0; coin = next[coin]) {
                    group[coin] = ra;
                    value[coin] += shift;  // viz: move
                    big.merge(value[coin], 1, Integer::sum);
                }
                next[last[ra]] = rb;
                last[ra] = last[rb];
                size[ra] += size[rb];
                table.set(rb, null);
            }
            out[step] = pairs;  // viz: count
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long t = in.nextLong();
        int[][] notes = new int[q][3];
        for (int[] note : notes)
            for (int j = 0; j < 3; j++) note[j] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (long x : pairCounts(n, t, notes)) text.append(x).append('\n');
        System.out.print(text);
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
