import java.io.*;
import java.util.*;

public class Main {
    // Return {smallest cost, stamp length}; length 0 means everything is painted.
    static long[] cheapestStamp(char[] s, int a, int b) {
        int n = s.length;
        int[] z = new int[n];
        for (int i = 1, left = 0, right = 0; i < n; i++) {
            int k = i < right ? Math.min(right - i, z[i - left]) : 0;
            while (i + k < n && s[k] == s[i + k]) k++;
            z[i] = k;
            if (i + k > right) {
                left = i;
                right = i + k;
            }
        }
        z[0] = n;
        int[] head = new int[n + 1], link = new int[n];
        for (int i = 0; i <= n; i++) head[i] = -1;
        for (int i = 0; i < n; i++) {
            link[i] = head[z[i]];
            head[z[i]] = i;
        }
        int[] before = new int[n + 1], after = new int[n + 1], gaps = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            before[i] = i - 1;
            after[i] = i + 1;
        }
        gaps[1] = n;
        long wide = n, width = n;
        long best = (long) n * b;
        int length = 0;
        for (int size = 1; size <= n; size++) {
            wide -= gaps[size];
            width -= (long) gaps[size] * size;
            for (int i = head[size - 1]; i >= 0; i = link[i]) {
                int p = before[i], q = after[i];
                int[] changed = {i - p, q - i, q - p};
                for (int x = 0; x < 3; x++) {
                    int gap = changed[x], sign = x == 2 ? 1 : -1;
                    gaps[gap] += sign;
                    if (gap > size) {
                        wide += sign;
                        width += (long) sign * gap;
                    }
                }
                after[p] = q;
                before[q] = p;
            }
            long cost = (long) a * size + b * (width - wide * size);  // viz: size
            if (cost < best) {
                best = cost;
                length = size;
            }
        }
        return new long[] {best, length};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int a = in.nextInt();
        int b = in.nextInt();
        long[] answer = cheapestStamp(in.next().toCharArray(), a, b);
        System.out.println(answer[0] + " " + answer[1]);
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
