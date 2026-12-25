import java.io.*;
import java.util.*;

public class Main {
    static long meetingPairs(int[] a, int[] b) {
        int n = a.length, top = 0;
        for (int v : a) top = Math.max(top, v);
        int[] mu = new int[top + 1], seen = new int[top + 1];
        mu[1] = 1;
        for (int g = 1; g <= top; g++)
            for (int d = 2 * g; d <= top; d += g) mu[d] -= mu[g];
        int[] start = new int[top + 2], sorted = new int[n];
        for (int v : a) start[v + 1]++;
        for (int v = 1; v <= top + 1; v++) start[v] += start[v - 1];
        int[] at = start.clone();
        for (int i = 0; i < n; i++) sorted[at[a[i]]++] = b[i];
        long total = 0;
        int[] group = new int[n];
        for (int d = 1; d <= top; d++) {
            int size = 0;
            for (int m = d; m <= top; m += d)
                for (int i = start[m]; i < start[m + 1]; i++) group[size++] = sorted[i];
            if (size < 2) continue;
            for (int h = 1; h * h <= d; h++) {
                if (d % h != 0) continue;
                for (int g : h * h == d ? new int[] {h} : new int[] {h, d / h}) {
                    int sign = mu[d / g];
                    if (sign == 0) continue;
                    long pairs = 0;
                    for (int i = 0; i < size; i++) pairs += seen[group[i] % g]++;
                    for (int i = 0; i < size; i++) seen[group[i] % g] = 0;
                    total += sign * pairs;  // viz: add
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(meetingPairs(a, b));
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
