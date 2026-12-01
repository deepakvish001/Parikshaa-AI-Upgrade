import java.io.*;
import java.util.*;

// Mistake: the pair count is an int. When 65537 or more students share a number, the count
// passes 2^31 - 1 and wraps around to a wrong (often negative) value.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Integer, Integer> cnt = new HashMap<>();
        int pairs = 0;
        for (int j = 0; j < n; j++) {
            int x = in.nextInt();
            int c = cnt.getOrDefault(x, 0);
            pairs += c;
            cnt.put(x, c + 1);
        }
        System.out.println(pairs);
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
