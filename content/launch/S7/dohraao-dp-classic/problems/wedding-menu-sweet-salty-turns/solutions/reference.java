import java.io.*;
import java.util.*;

public class Main {
    static int longestFeast(String a, String b) {
        int m = b.length();
        int[] sweet = new int[m + 1], salty = new int[m + 1];
        for (char c : a.toCharArray()) {
            int[] ns = sweet.clone(), nt = salty.clone();
            for (int j = 1; j <= m; j++) {
                ns[j] = Math.max(ns[j], ns[j - 1]);
                nt[j] = Math.max(nt[j], nt[j - 1]);
                if (b.charAt(j - 1) == c) {
                    if (Character.isUpperCase(c)) ns[j] = Math.max(ns[j], salty[j - 1] + 1);
                    else nt[j] = Math.max(nt[j], sweet[j - 1] + 1);
                }
            }
            sweet = ns; salty = nt;  // viz: dish
        }
        return Math.max(sweet[m], salty[m]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next(), b = in.next();
        System.out.println(longestFeast(a, b));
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
