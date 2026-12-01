import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the print loop runs "while nxt[cur] != 0", so it stops ON the last node
    // without printing it. The last node is the first notice pinned, and a board with
    // one notice prints nothing.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            int[] val = new int[n + 1], nxt = new int[n + 1];
            int head = 0;
            for (int i = 1; i <= n; i++) {
                st.nextToken();
                val[i] = (int) st.nval;
                nxt[i] = head;
                head = i;
            }
            StringBuilder line = new StringBuilder();
            int cur = head;
            while (nxt[cur] != 0) {
                if (line.length() > 0) line.append(' ');
                line.append(val[cur]);
                cur = nxt[cur];
            }
            out.append(line).append('\n');
        }
        System.out.print(out);
    }
}
