import java.io.*;
import java.util.*;

public class Main {
    // Bug: joins the run of 1s before each missed day with the run after it, which is right when
    // there is a missed day to strike out. With no '0' at all it prints n, as if striking out
    // nothing were allowed; the card must be used, so the answer is n - 1.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        int[] before = new int[n], after = new int[n];
        for (int i = 0; i < n; i++) before[i] = s.charAt(i) == '1' ? (i > 0 ? before[i - 1] : 0) + 1 : 0;
        for (int i = n - 1; i >= 0; i--) after[i] = s.charAt(i) == '1' ? (i + 1 < n ? after[i + 1] : 0) + 1 : 0;
        int best = 0;
        boolean anyZero = false;
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) == '0') {
                anyZero = true;
                int left = i > 0 ? before[i - 1] : 0;
                int right = i + 1 < n ? after[i + 1] : 0;
                best = Math.max(best, left + right);
            }
        }
        if (!anyZero) best = n;
        System.out.println(best);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
