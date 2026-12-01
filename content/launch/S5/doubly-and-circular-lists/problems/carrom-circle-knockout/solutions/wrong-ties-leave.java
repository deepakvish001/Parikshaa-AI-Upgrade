import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses <= instead of <, so a player whose score EQUALS a neighbour's (and is not
    // higher than the other) also leaves. The rule says strictly lower than both.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            int[] s = new int[n + 1];
            for (int i = 1; i <= n; i++) { st.nextToken(); s[i] = (int) st.nval; }
            int[] nxt = new int[n + 1], prv = new int[n + 1];
            for (int p = 1; p <= n; p++) { nxt[p] = p % n + 1; prv[p] = (p - 2 + n) % n + 1; }
            int[] gone = new int[n + 1], seen = new int[n + 1];
            ArrayList<Integer> cand = new ArrayList<>();
            for (int p = 1; p <= n; p++) cand.add(p);
            int alive = n, rnd = 0;
            while (alive >= 3 && !cand.isEmpty()) {
                rnd++;
                ArrayList<Integer> losers = new ArrayList<>();
                for (int p : cand) {
                    if (gone[p] != 0 || seen[p] == rnd) continue;
                    seen[p] = rnd;
                    if (s[p] <= s[prv[p]] && s[p] <= s[nxt[p]]) losers.add(p);
                }
                cand = new ArrayList<>();
                for (int p : losers) {
                    if (alive < 3) break;
                    gone[p] = rnd;
                    int l = prv[p], r = nxt[p];
                    nxt[l] = r; prv[r] = l;
                    alive--;
                    cand.add(l); cand.add(r);
                }
            }
            for (int i = 1; i <= n; i++) {
                if (i > 1) out.append(' ');
                out.append(gone[i]);
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
