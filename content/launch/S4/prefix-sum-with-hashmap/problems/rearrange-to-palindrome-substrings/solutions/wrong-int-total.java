import java.io.*;
import java.util.*;

// The right idea, but the total is an int. For n = 2 * 10^5 the answer can reach about 2 * 10^10,
// far above 2147483647, and the int wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        HashMap<Integer, Integer> seen = new HashMap<>();
        seen.put(0, 1);
        int mask = 0;
        int total = 0;
        for (int i = 0; i < n; i++) {
            mask ^= 1 << (s.charAt(i) - 'a');
            total += seen.getOrDefault(mask, 0);
            for (int b = 0; b < 26; b++) total += seen.getOrDefault(mask ^ (1 << b), 0);
            seen.merge(mask, 1, Integer::sum);
        }
        System.out.println(total);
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
