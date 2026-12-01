import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int[][] regs = new int[3][];
        for (int r = 0; r < 3; r++) {
            int k = in.nextInt();
            regs[r] = new int[k];
            for (int i = 0; i < k; i++) regs[r][i] = in.nextInt();
        }
        List<Integer> ans = new ArrayList<>();
        // TODO: the different ids that appear in at least 2 of the 3 registers, in increasing order
        StringBuilder out = new StringBuilder();
        out.append(ans.size()).append('\n');
        for (int i = 0; i < ans.size(); i++) out.append(ans.get(i)).append(i + 1 < ans.size() ? ' ' : '\n');
        System.out.print(out);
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
