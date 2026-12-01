import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        HashMap<String, Integer> cnt = new HashMap<>(2 * n + 1);
        ArrayDeque<String> q = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int t = 1; t <= n; t++) {
            String x = next();  // a String, never parsed: "0450" and "450" differ
            int c = cnt.merge(x, 1, Integer::sum);
            if (c == 1) q.addLast(x);
            while (!q.isEmpty() && cnt.get(q.peekFirst()) > 1) q.pollFirst();
            String ans = q.isEmpty() ? "NONE" : q.peekFirst();
            out.append(ans).append('\n');                                      // viz: order
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
