import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts the couplings (arrows) instead of the vans. It starts with the first van's
    // load but count = 0, and adds 1 only when it moves to a next van, so every count is 1 too small.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(st.nextToken());
        long[] w = new long[n + 1];
        int[] nxt = new int[n + 1];
        st = new StringTokenizer(br.readLine());
        for (int i = 1; i <= n; i++) w[i] = Long.parseLong(st.nextToken());
        st = new StringTokenizer(br.readLine());
        for (int i = 1; i <= n; i++) nxt[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < k; q++) {
            int cur = Integer.parseInt(st.nextToken());
            int count = 0;
            long total = w[cur];
            while (nxt[cur] != 0) {
                cur = nxt[cur];
                count++;
                total += w[cur];
            }
            out.append(count).append(' ').append(total).append('\n');
        }
        System.out.print(out);
    }
}
