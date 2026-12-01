import java.io.*;
import java.util.*;

// Wrong: adds "A and B", then "B and C", then "A and C" to 1 list and sorts it. An id in all 3
// registers is in all 3 pairs, so it is printed 3 times and counted 3 times.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        List<HashSet<Integer>> s = new ArrayList<>();
        for (int r = 0; r < 3; r++) {
            int k = in.nextInt();
            HashSet<Integer> h = new HashSet<>();
            for (int i = 0; i < k; i++) h.add(in.nextInt());
            s.add(h);
        }
        List<Integer> ans = new ArrayList<>();
        int[][] pairs = {{0, 1}, {1, 2}, {0, 2}};
        for (int[] p : pairs)
            for (int x : s.get(p[0]))
                if (s.get(p[1]).contains(x)) ans.add(x);
        Collections.sort(ans);
        StringBuilder out = new StringBuilder();
        out.append(ans.size()).append('\n');
        for (int i = 0; i < ans.size(); i++) out.append(ans.get(i)).append(i + 1 < ans.size() ? ' ' : '\n');
        System.out.print(out);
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
