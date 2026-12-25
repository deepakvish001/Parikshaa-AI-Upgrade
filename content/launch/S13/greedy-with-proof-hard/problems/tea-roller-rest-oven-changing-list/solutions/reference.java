import java.io.*;
import java.util.*;

public class Main {
    // Batches are 0-based in a, r, b; changes holds 1-based numbers. Return the q answers.
    static long[] ovenTimes(int n, int[] a, int[] r, int[] b, int[] changes) {
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) {
            long key = a[i] <= b[i] ? a[i] + r[i] : 1000000L - b[i] - r[i];
            keys[i] = key * 100000L + i;
        }
        // The late group gets keys above every key of the early group.
        for (int i = 0; i < n; i++) if (a[i] > b[i]) keys[i] += 1000000L * 100000L;
        Arrays.sort(keys);
        int[] place = new int[n];
        for (int p = 0; p < n; p++) place[(int) (keys[p] % 100000L)] = p;
        int size = 1;
        while (size < n) size *= 2;
        long[] roll = new long[2 * size], dry = new long[2 * size], fin = new long[2 * size];
        long[] answers = new long[changes.length];
        for (int k = 0; k < changes.length; k++) {
            int i = changes[k] - 1, x = size + place[i];
            if (fin[x] != 0) {
                roll[x] = dry[x] = fin[x] = 0;
            } else {
                roll[x] = a[i];
                dry[x] = b[i];
                fin[x] = (long) a[i] + r[i] + b[i];
            }
            for (x /= 2; x > 0; x /= 2) {
                int left = 2 * x, right = 2 * x + 1;
                roll[x] = roll[left] + roll[right];
                dry[x] = dry[left] + dry[right];
                fin[x] = Math.max(fin[left] + dry[right], roll[left] + fin[right]);
            }
            answers[k] = fin[1];  // viz: change
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], r = new int[n], b = new int[n], changes = new int[q];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            r[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        for (int k = 0; k < q; k++) changes[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : ovenTimes(n, a, r, b, changes)) out.append(x).append('\n');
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
