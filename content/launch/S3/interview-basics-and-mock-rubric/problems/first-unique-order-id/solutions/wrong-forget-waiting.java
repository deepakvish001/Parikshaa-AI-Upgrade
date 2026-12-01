import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: keeps only 1 candidate. When the shown id repeats later, it waits for the
    // next NEW id instead of falling back to older ids that are still single. On
    // sample 1, after "412 87 412" it shows NONE, but 87 is still waiting.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        HashMap<String, Integer> cnt = new HashMap<>();
        String shown = null;
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < n; t++) {
            String x = next();
            int c = cnt.merge(x, 1, Integer::sum);
            if (c == 1 && shown == null) shown = x;
            else if (c > 1 && x.equals(shown)) shown = null;
            out.append(shown == null ? "NONE" : shown).append('\n');
        }
        System.out.print(out);
    }
}
