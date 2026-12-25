import java.io.*;
import java.util.*;

public class Main {
    // question j: start at pole starts[j], height at least needs[j], take the ks[j]-th one.
    static int[] findPoles(int[] height, int[] starts, int[] needs, int[] ks) {
        int n = height.length, q = starts.length;
        int[] tree = new int[n + 1], answer = new int[q];
        long[] tall = new long[n], order = new long[q];
        for (int i = 0; i < n; i++) tall[i] = -height[i] * 100000L + i;
        for (int j = 0; j < q; j++) order[j] = -needs[j] * 100000L + j;
        Arrays.sort(tall);
        Arrays.sort(order);
        int top = 1;
        while (top * 2 <= n) top *= 2;
        int active = 0;
        for (long key : order) {
            int j = (int) Math.floorMod(key, 100000L);
            while (active < n && height[(int) Math.floorMod(tall[active], 100000L)] >= needs[j]) {
                for (int i = (int) Math.floorMod(tall[active], 100000L) + 1; i <= n; i += i & -i) {
                    tree[i] += 1;  // viz: add
                }
                active++;
            }
            answer[j] = -1;
            int rank = ks[j];
            for (int i = starts[j] - 1; i > 0; i -= i & -i) rank += tree[i];
            if (rank > active) continue;
            int pos = 0;
            for (int step = top; step > 0; step /= 2) {
                if (pos + step <= n && tree[pos + step] < rank) {
                    pos += step;
                    rank -= tree[pos];
                }
            }
            answer[j] = pos + 1;  // viz: found
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] height = new int[n], starts = new int[q], needs = new int[q], ks = new int[q];
        for (int i = 0; i < n; i++) height[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            starts[i] = in.nextInt();
            needs[i] = in.nextInt();
            ks[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : findPoles(height, starts, needs, ks)) sb.append(x).append('\n');
        System.out.print(sb);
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
