import java.io.*;
import java.util.*;

public class Main {
    static int bestShared(int[] price, String a, String b) {
        int[] prev = new int[b.length() + 1];
        int[] cur = new int[b.length() + 1];
        for (int i = 1; i <= a.length(); i++) {
            int value = price[a.charAt(i - 1) - 'a'];
            for (int j = 1; j <= b.length(); j++) {
                int top = Math.max(prev[j], cur[j - 1]);
                if (a.charAt(i - 1) == b.charAt(j - 1)) top = Math.max(top, prev[j - 1] + value);
                cur[j] = top;  // viz: cell
            }
            int[] swap = prev;
            prev = cur;
            cur = swap;
        }
        return prev[b.length()];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] price = new int[26];
        for (int i = 0; i < 26; i++) price[i] = in.nextInt();
        String a = in.next();
        String b = in.next();
        System.out.println(bestShared(price, a, b));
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
