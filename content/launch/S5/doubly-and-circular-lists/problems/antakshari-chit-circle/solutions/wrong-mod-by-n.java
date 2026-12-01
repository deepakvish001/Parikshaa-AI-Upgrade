import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reduces the chit modulo n, the size of the ORIGINAL circle, instead of r, the
    // number of friends still in it. After the first round the circle is smaller, so
    // (k - 1) % n is the wrong number of places to walk.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        int[] nxt = new int[n + 1], prv = new int[n + 1];
        for (int p = 1; p <= n; p++) {
            nxt[p] = p % n + 1;
            prv[p] = (p - 2 + n) % n + 1;
        }
        int cur = 1;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            st.nextToken();
            long k = (long) st.nval;
            long m = (k - 1) % n;
            for (long s = 0; s < m; s++) cur = nxt[cur];
            int victim = cur;
            if (i > 0) out.append(' ');
            out.append(victim);
            int before = prv[victim], after = nxt[victim];
            nxt[before] = after;
            prv[after] = before;
            cur = after;
        }
        System.out.println(out);
    }
}
