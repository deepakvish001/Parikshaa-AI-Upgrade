import java.io.*;
import java.util.*;

public class Main {
    // Bug: starts from all D days, as if every day of the season were booked. Days that no booking
    // covers (coverage 0) are free before and after the cancel, so they must not be counted.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int D = in.nextInt(), n = in.nextInt();
        int[] L = new int[n], R = new int[n];
        int[] d = new int[D + 2];
        for (int k = 0; k < n; k++) {
            L[k] = in.nextInt();
            R[k] = in.nextInt();
            d[L[k]] += 1;
            d[R[k] + 1] -= 1;
        }
        int[] one = new int[D + 1];
        int cover = 0;
        for (int day = 1; day <= D; day++) {
            cover += d[day];
            one[day] = one[day - 1] + (cover == 1 ? 1 : 0);
        }
        int least = D + 1;
        for (int k = 0; k < n; k++) least = Math.min(least, one[R[k]] - one[L[k] - 1]);
        System.out.println(D - least);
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
