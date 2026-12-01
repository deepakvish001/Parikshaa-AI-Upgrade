import java.io.*;
import java.util.*;

// Wrong: finds only the gaps BETWEEN the merged busy blocks and cuts them to the day. It forgets the free
// time before the first busy period and after the last one (and a day with no busy period at all).
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int k = in.nextInt(), s = in.nextInt(), e = in.nextInt();
            List<int[]> busy = new ArrayList<>();
            for (int i = 0; i < k; i++) {
                int c = in.nextInt();
                for (int j = 0; j < c; j++) busy.add(new int[] {in.nextInt(), in.nextInt()});
            }
            busy.sort((x, y) -> Integer.compare(x[0], y[0]));
            List<int[]> res = new ArrayList<>();
            if (!busy.isEmpty()) {
                int cur = busy.get(0)[1];
                for (int i = 1; i < busy.size(); i++) {
                    int l = busy.get(i)[0], r = busy.get(i)[1];
                    if (l > cur) {
                        int a = Math.max(cur, s), b = Math.min(l, e);
                        if (a < b) res.add(new int[] {a, b});
                    }
                    cur = Math.max(cur, r);
                }
            }
            out.append(res.size()).append('\n');
            for (int[] w : res) out.append(w[0]).append(' ').append(w[1]).append('\n');
        }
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
