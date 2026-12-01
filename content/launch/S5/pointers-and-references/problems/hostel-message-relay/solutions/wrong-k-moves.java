import java.io.*;
import java.util.*;

public class Main {
    // Wrong: makes k moves instead of k - 1, as if the start were person 0. It checks for null,
    // but every answer is the person one after the right one (and k = 1 never gives the start).
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        int[] val = new int[n + 1];
        int[] nxt = new int[n + 1];
        st = new StringTokenizer(br.readLine());
        for (int i = 1; i <= n; i++) val[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        for (int i = 1; i <= n; i++) nxt[i] = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            st = new StringTokenizer(br.readLine());
            int cur = Integer.parseInt(st.nextToken());
            int k = Integer.parseInt(st.nextToken());
            for (int step = 0; step < k && cur != 0; step++) cur = nxt[cur];
            out.append(cur == 0 ? "none" : String.valueOf(val[cur])).append('\n');
        }
        System.out.print(out);
    }
}
