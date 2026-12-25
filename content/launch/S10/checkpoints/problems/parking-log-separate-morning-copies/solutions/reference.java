import java.io.*;
import java.util.*;

public class Main {
    static int alive(int[] link, int i) {
        while (link[i] != i) {
            link[i] = link[link[i]];
            i = link[i];
        }
        return i;
    }

    static int[] separateCopies(String s) {
        char[] t = s.toCharArray();
        int n = t.length;
        int[] z = new int[n];
        z[0] = n;
        for (int i = 1, left = 0, right = 0; i < n; i++) {
            int m = 0;
            if (i < right) m = Math.min(z[i - left], right - i);
            while (i + m < n && t[m] == t[i + m]) m++;
            z[i] = m;
            if (i + m > right) {
                left = i;
                right = i + m;
            }
        }
        int[] first = new int[n + 1];
        int[] after = new int[n];
        Arrays.fill(first, -1);
        for (int i = 0; i < n; i++) {
            after[i] = first[z[i]];
            first[z[i]] = i;
        }
        int[] link = new int[n + 1];
        for (int i = 0; i <= n; i++) link[i] = i;
        int[] answers = new int[n];
        for (int k = 1; k <= n; k++) {
            for (int i = first[k - 1]; i >= 0; i = after[i]) link[i] = i + 1;
            int copies = 0;
            for (int at = 0; at < n;) {
                copies++;
                at = alive(link, Math.min(n, at + k));  // viz: mark
            }
            answers[k - 1] = copies;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        for (int x : separateCopies(in.next())) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
