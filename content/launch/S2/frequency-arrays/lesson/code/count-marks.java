import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cnt = new int[11];           // marks are 0..10, so 11 boxes: cnt[m] = how many got m
        for (int i = 0; i < n; i++) cnt[in.nextInt()]++;
        StringBuilder out = new StringBuilder();
        for (int m = 0; m <= 10; m++)
            if (cnt[m] > 0) out.append(m).append(": ").append(cnt[m]).append('\n');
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
}
