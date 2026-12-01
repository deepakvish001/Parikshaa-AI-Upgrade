import java.io.*;
import java.util.*;

public class Main {
    static int deleteAt(int[] nxt, int head, int p) {
        int dummy = nxt.length - 1;
        nxt[dummy] = head;
        int prev = dummy;
        for (int s = 0; s < p - 1; s++) prev = nxt[prev];
        int gone = nxt[prev];
        nxt[prev] = nxt[gone];
        return nxt[dummy];
    }

    // Wrong: the deletions are right, but when every box is sold the head is 0 (null)
    // and the print loop simply prints an empty line instead of the word EMPTY.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            st.nextToken();
            int q = (int) st.nval;
            int[] val = new int[n + 2], nxt = new int[n + 2];
            for (int i = 1; i <= n; i++) {
                st.nextToken();
                val[i] = (int) st.nval;
                nxt[i] = (i < n) ? i + 1 : 0;
            }
            int head = 1;
            for (int j = 0; j < q; j++) {
                st.nextToken();
                head = deleteAt(nxt, head, (int) st.nval);
            }
            StringBuilder line = new StringBuilder();
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                if (line.length() > 0) line.append(' ');
                line.append(val[cur]);
            }
            out.append(line).append('\n');
        }
        System.out.print(out);
    }
}
