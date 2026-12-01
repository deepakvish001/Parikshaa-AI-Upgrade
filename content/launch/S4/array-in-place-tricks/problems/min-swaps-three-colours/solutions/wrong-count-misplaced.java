import java.io.*;
import java.util.*;

// Prints the number of misplaced jars, charging 1 swap per jar. But 1 swap of 2 jars that stand
// in each other's zones sends both home, so the count is too big whenever such a pair exists.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] want = a.clone();
        Arrays.sort(want);
        int misplaced = 0;
        for (int i = 0; i < n; i++) if (a[i] != want[i]) misplaced++;
        System.out.println(misplaced);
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
