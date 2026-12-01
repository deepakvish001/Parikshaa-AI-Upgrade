import java.io.*;
import java.util.*;

public class Main {
    // WRONG: g, y and r each fit in an int, so the cycle is an int too. But g + y + r can be
    // 3 * 10^9, which wraps round to a negative number, and every answer after it is wrong.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int g = Integer.parseInt(st.nextToken()), y = Integer.parseInt(st.nextToken()), r = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        int cycle = g + y + r;
        st = new StringTokenizer(br.readLine());
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            long p = Long.parseLong(st.nextToken()) % cycle;
            out.append(p < g ? 0 : cycle - p).append('\n');
        }
        System.out.print(out);
    }
}
