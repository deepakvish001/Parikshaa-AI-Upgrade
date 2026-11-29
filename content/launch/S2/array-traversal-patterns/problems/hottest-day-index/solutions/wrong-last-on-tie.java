import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses >= instead of >. A later day with the same temperature takes over,
    // so on a tie it prints the LAST hottest day, not the first.
    static int hottestDay(int[] a) {
        int best = 0;
        for (int i = 1; i < a.length; i++) {
            if (a[i] >= a[best]) {
                best = i;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(hottestDay(a) + 1);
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
