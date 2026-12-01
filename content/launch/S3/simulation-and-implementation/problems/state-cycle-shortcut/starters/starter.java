import java.io.*;
import java.util.*;

public class Main {
    // The contest template: a BufferedReader, 1 call per test case, 1 StringBuilder printed once.
    // k reaches 10^18: keep it in long.
    static int[] solve(int[] trays, long k) {
        // TODO: return the tray sizes after k nights, from biggest to smallest
        return new int[0];
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken());
            long k = Long.parseLong(st.nextToken());
            st = new StringTokenizer(br.readLine());
            int[] trays = new int[n];
            for (int i = 0; i < n; i++) trays[i] = Integer.parseInt(st.nextToken());
            int[] res = solve(trays, k);
            for (int i = 0; i < res.length; i++) {
                if (i > 0) sb.append(' ');
                sb.append(res[i]);
            }
            sb.append('\n');
        }
        System.out.print(sb);
    }
}
