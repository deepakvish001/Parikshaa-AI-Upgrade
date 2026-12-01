import java.io.*;
import java.util.*;

public class Main {
    // Strength of a squad = (weakest stamina) * (total stamina). For each player i, take the widest
    // squad in which s[i] is the weakest: it runs between the nearest strictly smaller player on each side.
    // The total can reach 10^11 and the strength 10^17: long.
    static long bestStrength(int[] s) {
        int n = s.length;
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + s[i];
        int[] left = new int[n], right = new int[n], st = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && s[st[top - 1]] >= s[i]) top--;
            left[i] = top == 0 ? -1 : st[top - 1];
            st[top++] = i;
        }
        top = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (top > 0 && s[st[top - 1]] >= s[i]) top--;
            right[i] = top == 0 ? n : st[top - 1];
            st[top++] = i;
        }
        long best = 0;
        for (int i = 0; i < n; i++) {
            long total = pre[right[i]] - pre[left[i] + 1];
            long strength = (long) s[i] * total;  // viz: window
            best = Math.max(best, strength);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(bestStrength(s));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
