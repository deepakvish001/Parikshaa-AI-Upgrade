import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reads "c = 0" as "move the block to the END" (after the last act), not to the
    // front. Every other move is right.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken(); int n = (int) st.nval;
        st.nextToken(); int m = (int) st.nval;
        int tail = n + 1;
        int[] prv = new int[n + 2], nxt = new int[n + 2];
        for (int k = 0; k <= tail; k++) { prv[k] = k - 1; nxt[k] = k + 1; }
        nxt[tail] = -1;
        for (int i = 0; i < m; i++) {
            st.nextToken(); int a = (int) st.nval;
            st.nextToken(); int b = (int) st.nval;
            st.nextToken(); int c = (int) st.nval;
            int before = prv[a], after = nxt[b];
            nxt[before] = after;
            prv[after] = before;
            if (c == 0) c = prv[tail];  // the last act
            int rest = nxt[c];
            nxt[c] = a; prv[a] = c;
            nxt[b] = rest; prv[rest] = b;
        }
        StringBuilder out = new StringBuilder();
        for (int k = nxt[0]; k != tail; k = nxt[k]) {
            if (out.length() > 0) out.append(' ');
            out.append(k);
        }
        System.out.println(out);
    }
}
