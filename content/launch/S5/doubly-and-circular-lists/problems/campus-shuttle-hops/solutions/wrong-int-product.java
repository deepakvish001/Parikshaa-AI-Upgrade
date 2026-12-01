import java.io.*;
import java.util.*;

public class Main {
    // Wrong: s and t fit in an int, so the learner keeps them as int and computes s * t
    // in int. The product passes 2147483647 and wraps around; the "+ n) % n" fix for
    // negative numbers hides the crash but the remainder is now wrong.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        int[] code = new int[n + 1], nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) { st.nextToken(); code[i] = (int) st.nval; }
        for (int i = 1; i <= n; i++) { st.nextToken(); nxt[i] = (int) st.nval; }
        int[] order = new int[n], pos = new int[n + 1];
        int len = 0, p = 1;
        do {
            pos[p] = len;
            order[len++] = p;
            p = nxt[p];
        } while (p != 1);
        st.nextToken();
        int q = (int) st.nval;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            st.nextToken(); int a = (int) st.nval;
            st.nextToken(); int s = (int) st.nval;
            st.nextToken(); int t = (int) st.nval;
            int moves = ((s * t) % n + n) % n;
            out.append(code[order[(pos[a] + moves) % n]]).append('\n');
        }
        System.out.print(out);
    }
}
