import java.io.*;
import java.util.*;

public class Main {
    // blocked has the resting numbers; rs has the random numbers, each below n - blocked.length.
    static int[] pickFree(int n, int[] blocked, int[] rs) {
        int k = n - blocked.length;
        int[] sorted = blocked.clone();
        Arrays.sort(sorted);
        Set<Integer> resting = new HashSet<>();
        for (int b : sorted) resting.add(b);
        Map<Integer, Integer> standIn = new HashMap<>();
        int up = k;
        for (int low : sorted) {
            if (low >= k) break;
            while (resting.contains(up)) up++;
            standIn.put(low, up);  // viz: pair
            up++;
        }
        int[] out = new int[rs.length];
        for (int i = 0; i < rs.length; i++) {
            out[i] = standIn.getOrDefault(rs[i], rs[i]);  // viz: draw
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] blocked = new int[m];
        for (int i = 0; i < m; i++) blocked[i] = in.nextInt();
        int[] rs = new int[q];
        for (int i = 0; i < q; i++) rs[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : pickFree(n, blocked, rs)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
