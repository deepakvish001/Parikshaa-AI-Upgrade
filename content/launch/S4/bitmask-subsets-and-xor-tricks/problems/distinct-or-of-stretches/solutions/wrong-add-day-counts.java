import java.io.*;
import java.util.*;

// Bug: counts the different ORs that end at each day and adds those counts up. An OR that ends
// at 2 different days is counted twice, so this counts (day, OR) pairs, not different ORs.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cur = new int[31], nxt = new int[31];
        int curLen = 0;
        long answer = 0;
        for (int r = 0; r < n; r++) {
            int v = in.nextInt();
            int nxtLen = 0;
            nxt[nxtLen++] = v;
            for (int k = 0; k < curLen; k++) {
                int y = cur[k] | v;
                if (y != nxt[nxtLen - 1]) nxt[nxtLen++] = y;
            }
            int[] t = cur; cur = nxt; nxt = t;
            curLen = nxtLen;
            answer += curLen;
        }
        System.out.println(answer);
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
