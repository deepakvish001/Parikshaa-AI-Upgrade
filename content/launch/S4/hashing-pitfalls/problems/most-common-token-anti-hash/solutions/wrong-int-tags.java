import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Integer, Integer> cnt = new HashMap<>();
        int best = 0, bestC = 0;
        for (int i = 0; i < n; i++) {
            int x = in.nextInt();  // tags go up to 10^18: Integer.parseInt throws on them
            int c = cnt.merge(x, 1, Integer::sum);
            if (c > bestC || (c == bestC && x < best)) {
                best = x; bestC = c;
            }
        }
        System.out.println(best + " " + bestC);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
