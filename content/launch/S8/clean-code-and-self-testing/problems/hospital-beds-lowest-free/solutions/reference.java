import java.io.*;
import java.util.*;

public class Main {
    // kinds[i] is 'A' or 'L'. Return the bed of every arrival, 0 if none.
    static List<Integer> assignBeds(int k, char[] kinds, int[] ids) {
        var freed = new PriorityQueue<Integer>();
        int unused = 1;
        var line = new ArrayDeque<Integer>();
        var bed = new int[100001];
        var gone = new boolean[100001];
        var order = new ArrayList<Integer>();
        for (int i = 0; i < kinds.length; i++) {
            final int p = ids[i];
            if (kinds[i] == 'A') {
                order.add(p);
                if (!freed.isEmpty()) {
                    bed[p] = freed.poll();  // viz: reuse
                } else if (unused <= k) {
                    bed[p] = unused++;  // viz: fresh
                } else {
                    line.add(p);  // viz: wait
                }
                continue;
            }
            if (bed[p] == 0) {
                gone[p] = true;  // viz: quit
                continue;
            }
            while (!line.isEmpty() && gone[line.peek()]) line.poll();
            if (!line.isEmpty()) {
                bed[line.poll()] = bed[p];  // viz: hand
            } else {
                freed.add(bed[p]);  // viz: free
            }
        }
        var result = new ArrayList<Integer>();
        for (var p : order) result.add(bed[p]);
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), q = in.nextInt();
        char[] kinds = new char[q];
        int[] ids = new int[q];
        for (int i = 0; i < q; i++) {
            kinds[i] = in.next().charAt(0);
            ids[i] = in.nextInt();
        }
        var out = new StringBuilder();
        for (var value : assignBeds(k, kinds, ids)) {
            if (out.length() > 0) out.append(' ');
            out.append(value);
        }
        System.out.println(out);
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
