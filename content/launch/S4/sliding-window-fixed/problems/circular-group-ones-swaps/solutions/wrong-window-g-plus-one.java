import java.io.*;
import java.util.*;

public class Main {
    // Bug: builds the first window with i <= g, so every window holds g + 1 chairs. It can count a cousin
    // who sits just outside the block, and then it reports 1 swap too few.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        int[] a = new int[n];
        int g = 0;
        for (int i = 0; i < n; i++) {
            a[i] = s.charAt(i) - '0';
            g += a[i];
        }
        int inside = 0;
        for (int i = 0; i <= g; i++) inside += a[i % n];
        int best = inside;
        for (int start = 1; start < n; start++) {
            inside += a[(start + g) % n] - a[start - 1];
            best = Math.max(best, inside);
        }
        System.out.println(Math.max(0, g - best));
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
