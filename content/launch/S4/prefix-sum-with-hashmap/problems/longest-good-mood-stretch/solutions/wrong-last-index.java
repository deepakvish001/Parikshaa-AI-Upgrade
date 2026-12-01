import java.io.*;
import java.util.*;

public class Main {
    // Bug: stores the LAST index of every prefix value (put instead of putIfAbsent). The lookup
    // then finds the latest start, which gives the shortest good stretch, not the longest.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        HashMap<Integer, Integer> first = new HashMap<>();
        first.put(0, -1);
        int pre = 0, best = 0;
        for (int i = 0; i < n; i++) {
            pre += (s.charAt(i) == 'G') ? 1 : -1;
            if (pre > 0) {
                best = i + 1;
            } else {
                Integer j = first.get(pre - 1);
                if (j != null) best = Math.max(best, i - j);
            }
            first.put(pre, i);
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
