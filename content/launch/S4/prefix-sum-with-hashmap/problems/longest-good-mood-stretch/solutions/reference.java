import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        // pre = (good days) - (bad days) among days 1..i+1
        // first[v] = the first index where the prefix value v appeared (-1 is the empty prefix)
        HashMap<Integer, Integer> first = new HashMap<>(2 * n + 2);
        first.put(0, -1);
        int pre = 0, best = 0;
        for (int i = 0; i < n; i++) {
            pre += (s.charAt(i) == 'G') ? 1 : -1;
            if (pre > 0) {
                best = i + 1;                                  // all of days 1..i+1 work
            } else {
                Integer j = first.get(pre - 1);
                if (j != null) best = Math.max(best, i - j);   // start after the first prefix pre - 1
            }
            first.putIfAbsent(pre, i);   // viz: day
        }
        System.out.println(best);
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
