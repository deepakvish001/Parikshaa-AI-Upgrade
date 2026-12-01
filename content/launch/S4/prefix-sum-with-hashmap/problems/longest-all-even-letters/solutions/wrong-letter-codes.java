import java.io.*;
import java.util.*;

// XORs the letter codes themselves (pre ^= s.charAt(i)) instead of 1 bit per letter. Different
// letters can cancel out: 'a' ^ 'b' ^ 'd' ^ 'g' = 0, so "abdg" looks all-even.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        HashMap<Integer, Integer> first = new HashMap<>();
        first.put(0, -1);
        int pre = 0, best = 0;
        for (int i = 0; i < n; i++) {
            pre ^= s.charAt(i);
            Integer seen = first.get(pre);
            if (seen != null) best = Math.max(best, i - seen);
            else first.put(pre, i);
        }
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
