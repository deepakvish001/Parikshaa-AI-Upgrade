import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer("");
        String[] w = null;
        int n = -1, k = 0;
        while (n < 0 || k < n) {
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
            String t = st.nextToken();
            if (n < 0) {
                n = Integer.parseInt(t);
                w = new String[n];
            } else w[k++] = t;
        }
        // Length first with Integer.compare; for equal lengths, compareTo gives the dictionary order.
        Arrays.sort(w, (x, y) -> x.length() != y.length()
                ? Integer.compare(x.length(), y.length()) : x.compareTo(y));    // viz: sorted
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(w[i]);                                                  // viz: put
        }
        out.append('\n');
        System.out.print(out);
    }
}
