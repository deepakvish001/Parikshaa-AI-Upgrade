import java.io.*;
import java.util.*;

public class Main {
    // Bug: uses the 1-candidate majority vote from the n / 2 problem, then checks that candidate against
    // n / 3. There can be 2 ids over a third, and the second one is never found.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] votes = new int[n];
        for (int i = 0; i < n; i++) votes[i] = in.nextInt();
        int cand = 0, k = 0;
        for (int x : votes) {
            if (k == 0) { cand = x; k = 1; }
            else if (x == cand) k++;
            else k--;
        }
        int real = 0;
        for (int x : votes) if (x == cand) real++;
        System.out.println(3L * real > n ? String.valueOf(cand) : "-1");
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
