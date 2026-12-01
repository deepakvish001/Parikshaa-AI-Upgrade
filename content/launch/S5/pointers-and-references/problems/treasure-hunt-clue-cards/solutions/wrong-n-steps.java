import java.io.*;
import java.util.*;

public class Main {
    // Wrong: walks exactly n times, as if every card were on the chain, and never checks for 0 (null).
    // After the last card cur becomes 0, and val[0] = 0 is printed again and again.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int s = Integer.parseInt(st.nextToken());
        int[] val = new int[n + 1];
        int[] nxt = new int[n + 1];
        st = new StringTokenizer(br.readLine());
        for (int i = 1; i <= n; i++) val[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        for (int i = 1; i <= n; i++) nxt[i] = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        int cur = s;
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(val[cur]);
            cur = nxt[cur];
        }
        System.out.println(out);
    }
}
