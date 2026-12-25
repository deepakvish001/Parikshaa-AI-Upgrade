import java.io.*;
import java.util.*;

public class Main {
    // events[i] is {type, s, c}. Return {student, clothes} of each bag, front to back.
    static List<long[]> laundryLine(int limit, int[][] events) {
        LinkedHashMap<Integer, Long> line = new LinkedHashMap<>();
        for (int[] e : events) {
            int s = e[1];
            Long had = line.get(s);
            if (e[0] == 1) {
                long total = (had == null ? 0 : had) + e[2];
                if (total > limit) line.remove(s);
                line.put(s, total);  // viz: event
            } else if (had != null) {
                long left = had - e[2];
                if (left <= 0) line.remove(s);
                else line.put(s, left);  // viz: back
            }
        }
        List<long[]> result = new ArrayList<>();
        for (Map.Entry<Integer, Long> bag : line.entrySet()) result.add(new long[] {bag.getKey(), bag.getValue()});
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int limit = in.nextInt();
        int[][] events = new int[n][3];
        for (int[] e : events) for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        List<long[]> result = laundryLine(limit, events);
        StringBuilder out = new StringBuilder();
        out.append(result.size()).append('\n');
        for (long[] bag : result) out.append(bag[0]).append(' ').append(bag[1]).append('\n');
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
