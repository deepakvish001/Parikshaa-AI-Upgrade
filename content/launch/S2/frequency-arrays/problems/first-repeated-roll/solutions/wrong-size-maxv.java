import java.io.*;
import java.util.*;

public class Main {
    // Wrong: makes 1000000 boxes (0 to 999999). Roll number 1000000 then does
    // cnt[1000000]++, a box that does not exist, and Java throws ArrayIndexOutOfBoundsException.
    static int[] cnt = new int[1000000];

    static int firstRepeated(int[] rolls) {
        for (int i = 0; i < rolls.length; i++) {
            int x = rolls[i];
            cnt[x]++;
            if (cnt[x] == 2) return x;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] rolls = new int[n];
        for (int i = 0; i < n; i++) rolls[i] = in.nextInt();
        System.out.println(firstRepeated(rolls));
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
