import java.io.*;
import java.util.*;

// Mistake (algorithm): stops reading candidates once it has k of them, then sorts those k. The k
// easiest problems can come later in the list, so the cut must happen after the sort.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), r = in.nextInt(), k = in.nextInt();
        List<int[]> picks = new ArrayList<>();
        for (int j = 0; j < n; j++) {
            int pid = in.nextInt(), rating = in.nextInt(), solved = in.nextInt();
            if (picks.size() < k && solved == 0 && r + 100 <= rating && rating <= r + 200) {
                picks.add(new int[] {rating, pid});
            }
        }
        picks.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        StringBuilder out = new StringBuilder();
        for (int[] p : picks) out.append(p[1]).append(' ').append(p[0]).append('\n');
        if (picks.isEmpty()) out.append("none\n");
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
