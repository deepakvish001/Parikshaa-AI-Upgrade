import java.io.*;
import java.util.*;

public class Main {
    // Wrong: this is a search, not a count. It breaks out of the walk at the first
    // ball with x runs, so it never reports more than one ball.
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
            int head = (int) st.nval;
            st.nextToken();
            int x = (int) st.nval;
            int[] run = new int[n + 1], nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) {
                st.nextToken();
                run[i] = (int) st.nval;
            }
            for (int i = 1; i <= n; i++) {
                st.nextToken();
                nxt[i] = (int) st.nval;
            }
            List<Integer> found = new ArrayList<>();
            int pos = 0;
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                pos++;
                if (run[cur] == x) {
                    found.add(pos);
                    break;
                }
            }
            out.append(found.size());
            for (int p : found) out.append(' ').append(p);
            out.append('\n');
        }
        System.out.print(out);
    }
}
