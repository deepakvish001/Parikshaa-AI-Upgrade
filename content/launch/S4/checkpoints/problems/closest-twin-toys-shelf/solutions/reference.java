import java.io.*;
import java.util.*;

public class Main {
    // Return {smallest gap, kind}, or {-1, -1}.
    static int[] closestTwins(int[] t) {
        int[] last = new int[100001];
        Arrays.fill(last, -1);
        int gap = -1, kind = -1;
        for (int i = 0; i < t.length; i++) {
            int x = t[i];
            if (last[x] >= 0 && (gap == -1 || i - last[x] < gap)) {
                gap = i - last[x];
                kind = x;
            }
            last[x] = i;  // viz: toy
        }
        return new int[] {gap, kind};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        int[] answer = closestTwins(t);
        System.out.println(answer[0] + " " + answer[1]);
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
