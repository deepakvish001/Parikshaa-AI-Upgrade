import java.io.*;
import java.util.*;

public class Main {
    // Bug: every value fits in int (at most 2 * 10^9), so it uses int, and checks
    // "if (load + u <= cap) everyone boards". But load + u can reach 4 * 10^9 and wraps
    // to a negative number: in sample 3, 1500000000 + 1000000000 becomes negative, so all
    // board and the load itself wraps.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int cap = Integer.parseInt(st.nextToken());
        int load = 0, peak = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            st = new StringTokenizer(br.readLine());
            int d = Integer.parseInt(st.nextToken()), u = Integer.parseInt(st.nextToken());
            load -= d;
            int left;
            if (load + u <= cap) {
                load += u;
                left = 0;
            } else {
                left = u - (cap - load);
                load = cap;
            }
            peak = Math.max(peak, load);
            out.append(left).append(i + 1 < n ? ' ' : '\n');
        }
        out.append(peak).append('\n');
        System.out.print(out);
    }
}
