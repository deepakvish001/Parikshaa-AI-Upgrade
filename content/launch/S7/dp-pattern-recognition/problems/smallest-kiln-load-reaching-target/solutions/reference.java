import java.io.*;
import java.util.*;

public class Main {
    static int smallestLoad(int[] weight, int w) {
        int total = 0;
        for (int x : weight) total += x;
        boolean[] can = new boolean[total + 1];
        can[0] = true;
        for (int x : weight) {
            for (int s = total; s >= x; s--) can[s] |= can[s - x];  // viz: add
        }
        for (int s = w; s <= total; s++)
            if (can[s]) return s;
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt();
        int[] weight = new int[n];
        for (int i = 0; i < n; i++) weight[i] = in.nextInt();
        System.out.println(smallestLoad(weight, w));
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
