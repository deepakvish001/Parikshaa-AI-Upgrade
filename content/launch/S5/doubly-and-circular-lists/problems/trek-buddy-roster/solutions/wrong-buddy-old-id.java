import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the copy gets new values and new next arrows, but each buddy arrow is copied
    // as it is, so the copy's buddies point at cards of the ORIGINAL roster.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.resetSyntax();
        st.wordChars(33, 126);
        st.whitespaceChars(0, 32);
        st.nextToken(); int n = Integer.parseInt(st.sval);
        st.nextToken(); int head = Integer.parseInt(st.sval);
        int[] val = new int[2 * n + 1], nxt = new int[2 * n + 1], bud = new int[2 * n + 1];
        for (int i = 1; i <= n; i++) { st.nextToken(); val[i] = Integer.parseInt(st.sval); }
        for (int i = 1; i <= n; i++) { st.nextToken(); nxt[i] = Integer.parseInt(st.sval); }
        for (int i = 1; i <= n; i++) { st.nextToken(); bud[i] = Integer.parseInt(st.sval); }
        int k = 0;
        for (int p = head; p != 0; p = nxt[p]) {
            int copy = n + 1 + k;
            val[copy] = val[p];
            nxt[copy] = nxt[p] != 0 ? copy + 1 : 0;
            bud[copy] = bud[p];  // still an old id
            k++;
        }
        st.nextToken(); int q = Integer.parseInt(st.sval);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            st.nextToken(); String op = st.sval;
            st.nextToken(); int x = Integer.parseInt(st.sval);
            if (op.equals("val")) out.append(val[x]).append('\n');
            else if (op.equals("bud")) out.append(bud[x]).append('\n');
            else if (op.equals("nxt")) out.append(nxt[x]).append('\n');
            else {
                st.nextToken(); int y = Integer.parseInt(st.sval);
                if (op.equals("setval")) val[x] = y; else bud[x] = y;
            }
        }
        System.out.print(out);
    }
}
