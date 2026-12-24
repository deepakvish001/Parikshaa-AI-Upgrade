import java.io.*;
import java.util.*;

public class Main {
    static int fewestBoxes(int n, int x, int[] size) {
        int none = x + 1;
        int[] fewest = new int[x + 1];
        Arrays.fill(fewest, none);
        fewest[0] = 0;
        for (int s : size) {
            for (int c = s; c <= x; c++) {
                if (fewest[c - s] + 1 < fewest[c]) fewest[c] = fewest[c - s] + 1;
            }
            int now = fewest[x];  // viz: size
        }
        return fewest[x] < none ? fewest[x] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        int[] size = new int[n];
        for (int i = 0; i < n; i++) size[i] = in.nextInt();
        System.out.println(fewestBoxes(n, x, size));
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
