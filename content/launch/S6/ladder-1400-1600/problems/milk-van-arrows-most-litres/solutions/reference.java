import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] and milk[i] belong to village i, for i = 1..n. Return {village, litres}.
    static long[] bestStart(int n, int[] nxt, long[] milk) {
        int[] into = new int[n + 1], order = new int[n + 1], loop = new int[n + 1];
        int size = 0;
        for (int i = 1; i <= n; i++) into[nxt[i]]++;
        for (int i = 1; i <= n; i++)
            if (into[i] == 0) order[size++] = i;
        for (int k = 0; k < size; k++) {
            int b = nxt[order[k]];
            if (--into[b] == 0) order[size++] = b;
        }
        long[] total = new long[n + 1];
        for (int s = 1; s <= n; s++) {
            if (into[s] <= 0) continue;
            int length = 0, at = s;
            long whole = 0;
            while (into[at] > 0) {
                into[at] = 0;
                loop[length++] = at;
                whole += milk[at];
                at = nxt[at];
            }
            for (int k = 0; k < length; k++) total[loop[k]] = whole;  // viz: loop
        }
        for (int k = size - 1; k >= 0; k--) {
            int a = order[k];
            total[a] = milk[a] + total[nxt[a]];  // viz: tail
        }
        int best = 1;
        for (int i = 2; i <= n; i++)
            if (total[i] > total[best]) best = i;
        return new long[] {best, total[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] nxt = new int[n + 1];
        long[] milk = new long[n + 1];
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        for (int i = 1; i <= n; i++) milk[i] = in.nextLong();
        long[] answer = bestStart(n, nxt, milk);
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
