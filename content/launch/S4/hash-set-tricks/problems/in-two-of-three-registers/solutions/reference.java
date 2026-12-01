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
        HashMap<Integer, Integer> cnt = new HashMap<>();   // member id -> in how many registers it appears
        for (int r = 0; r < 3; r++) {
            HashSet<Integer> once = new HashSet<>();   // each register counts an id once
            for (int v : regs[r]) once.add(v);
            for (int x : once) {
                cnt.merge(x, 1, Integer::sum);   // viz: mark
            }
        }
        int[] ans = cnt.entrySet().stream().filter(e -> e.getValue() >= 2).mapToInt(Map.Entry::getKey).toArray();
        Arrays.sort(ans);
        StringBuilder out = new StringBuilder();
        out.append(ans.length).append('\n');
        for (int i = 0; i < ans.length; i++) out.append(ans[i]).append(i + 1 < ans.length ? ' ' : '\n');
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
