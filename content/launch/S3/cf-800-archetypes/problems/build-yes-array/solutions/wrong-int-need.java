import java.io.*;
import java.util.*;

public class Main {
    // Bug: n fits in an int, so n * (n + 1) / 2 is computed in int. For n above 65535 the
    // product passes 2147483647 and wraps, so both the check and the last amount are wrong.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int t = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken());
            long s = Long.parseLong(st.nextToken());
            int need = n * (n + 1) / 2;
            if (s < need) {
                out.append("-1\n");
            } else {
                for (int v = 1; v < n; v++) out.append(v).append(' ');
                out.append(s - (need - n)).append('\n');
            }
        }
        System.out.print(out);
    }
}
