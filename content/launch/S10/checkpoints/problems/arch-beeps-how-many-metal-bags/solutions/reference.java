import java.io.*;
import java.util.*;

public class Main {
    // beep and opened are strings of 0 and 1. Return {fewest, most}, or null.
    static int[] metalRange(int n, int r, String beep, String opened) {
        int[] silent = new int[n + 1], last = new int[n];
        for (int i = 0; i < n; i++) silent[i + 1] = silent[i] + (beep.charAt(i) == '0' ? 1 : 0);
        int most = 0, at = -1;
        for (int i = 0; i < n; i++) {
            if (opened.charAt(i) == '0' && silent[Math.min(n, i + r + 1)] == silent[Math.max(0, i - r)]) {
                at = i;
                most++;
            }
            last[i] = at;
        }
        int fewest = 0, chosen = -1000000000;
        for (int i = 0; i < n; i++) {
            if (beep.charAt(i) == '1' && chosen < i - r) {
                chosen = last[Math.min(n - 1, i + r)];  // viz: pick
                if (chosen < 0 || chosen < i - r) return null;
                fewest++;  // viz: count
            }
        }
        return new int[] {fewest, most};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), r = in.nextInt();
        String beep = in.next(), opened = in.next();
        int[] answer = metalRange(n, r, beep, opened);
        if (answer == null) System.out.println(-1);
        else System.out.println(answer[0] + " " + answer[1]);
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
