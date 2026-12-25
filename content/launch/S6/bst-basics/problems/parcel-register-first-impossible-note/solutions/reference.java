import java.io.*;
import java.util.*;

public class Main {
    static int firstBad(int m, int[] seen, int t) {
        int low = 0, high = 1000001;
        boolean found = false;
        for (int i = 0; i < m; i++) {
            int x = seen[i];
            if (found || x <= low || x >= high) {  // viz: note
                return i + 1;
            }
            if (x < t) low = x;
            else if (x > t) high = x;
            else found = true;
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), t = in.nextInt();
        int[] seen = new int[m];
        for (int i = 0; i < m; i++) seen[i] = in.nextInt();
        System.out.println(firstBad(m, seen, t));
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
