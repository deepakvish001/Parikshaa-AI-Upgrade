import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // Temperatures are -50..50. Box index = value + 50, so -50 goes to box 0 and 50 to box 100.
        final int OFFSET = 50;
        int[] cnt = new int[101];
        for (int i = 0; i < n; i++) cnt[in.nextInt() + OFFSET]++;
        StringBuilder out = new StringBuilder();
        for (int b = 0; b <= 100; b++)
            for (int k = 0; k < cnt[b]; k++) out.append(b - OFFSET).append(' ');
        System.out.println(out.toString().trim());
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
