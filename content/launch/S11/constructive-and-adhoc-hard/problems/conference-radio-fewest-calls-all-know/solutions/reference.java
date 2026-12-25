import java.io.*;
import java.util.*;

public class Main {
    // Return the list of calls, each an array of keepers numbered from 1.
    static List<int[]> radioCalls(int n, int k) {
        List<int[]> calls = new ArrayList<>();
        if (n == 1) return calls;
        if (n <= k) {
            int[] c = new int[n];
            for (int v = 0; v < n; v++) c[v] = v + 1;
            calls.add(c);
            return calls;
        }
        if ((long) k * k < n) {
            int core = k * k;
            for (int j = 0, a = core + 1; a <= n; j++, a += k - 1) {
                int end = Math.min(n, a + k - 2);
                int[] c = new int[end - a + 2];
                c[0] = j % core + 1;
                for (int v = a; v <= end; v++) c[v - a + 1] = v;
                calls.add(c);
            }
            List<int[]> gather = new ArrayList<>(calls);
            for (int i = 0; i < k; i++) {
                int[] c = new int[k];
                for (int j = 0; j < k; j++) c[j] = i * k + j + 1;
                calls.add(c);
            }
            for (int j = 0; j < k; j++) {
                int[] c = new int[k];
                for (int i = 0; i < k; i++) c[i] = i * k + j + 1;
                calls.add(c);
            }
            calls.addAll(gather);
            return calls;
        }
        int r = (n + k - 1) / k, s = n - (r - 1) * k, informed = 1, many = 0;
        int[] rest = new int[n];
        if (r - 1 + s <= k) {
            int[] mixed = new int[r - 1 + s];
            for (int i = 0; i < r - 1; i++) {
                int[] c = new int[k];
                for (int j = 1; j <= k; j++) c[j - 1] = i * k + j;
                calls.add(c);
                mixed[i] = i * k + 1;
                for (int j = 2; j <= k; j++) rest[many++] = i * k + j;
            }
            for (int v = 0; v < s; v++) mixed[r - 1 + v] = (r - 1) * k + 1 + v;
            calls.add(mixed);
        } else {
            int[] left = new int[r];
            for (int g = 0; g < r; g++) {
                left[g] = (n - g + r - 1) / r;
                int[] c = new int[left[g]];
                for (int j = 0; j < left[g]; j++) c[j] = g + 1 + j * r;
                calls.add(c);  // viz: group
            }
            while (true) {
                boolean all = true;
                for (int x : left) all &= x > 0;
                if (!all) break;
                int[] call = new int[k];
                int size = 0;
                for (int g = 0; g < r; g++) {
                    left[g]--;
                    call[size++] = g + 1 + left[g] * r;
                }
                while (size < k) {
                    int best = 0;
                    for (int g = 1; g < r; g++)
                        if (left[g] > left[best]) best = g;
                    if (left[best] == 0) break;
                    left[best]--;
                    call[size++] = best + 1 + left[best] * r;
                }
                calls.add(Arrays.copyOf(call, size));  // viz: mix
            }
            informed = calls.get(r)[0];
            for (int g = 0; g < r; g++)
                for (int j = 0; j < left[g]; j++) rest[many++] = g + 1 + j * r;
        }
        for (int a = 0; a < many; a += k - 1) {
            int size = Math.min(k - 1, many - a);
            int[] c = new int[size + 1];
            c[0] = informed;
            System.arraycopy(rest, a, c, 1, size);
            calls.add(c);
        }
        return calls;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            List<int[]> calls = radioCalls(n, k);
            out.append(calls.size()).append('\n');
            for (int[] c : calls) {
                out.append(c.length);
                for (int v : c) out.append(' ').append(v);
                out.append('\n');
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
