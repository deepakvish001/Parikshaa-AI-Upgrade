import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long c = in.nextLong();
        // freq[t] = how many batches of type t are ordered
        HashMap<Long, Integer> freq = new HashMap<>();
        for (int i = 0; i < n; i++) {
            long t = in.nextLong();
            freq.merge(t, 1, Integer::sum);   // viz: count
        }
        long top = 0, ties = 0;   // the most batches of any 1 type, and how many types have that many
        for (int f : freq.values()) {
            if (f > top) {
                top = f;
                ties = 1;
            } else if (f == top) {
                ties++;
            }
        }
        // top - 1 full rounds of c + 1 minutes, then 1 last minute for each type with top batches
        long frame = (top - 1) * (c + 1) + ties;   // viz: frame
        long ans = Math.max(n, frame);   // viz: answer
        System.out.println(ans);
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
