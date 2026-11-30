import java.io.*;
import java.util.*;

public class Main {
    // Bug: the 2 keys are in the wrong order. compareTo decides first, so this is plain dictionary
    // order and the length is never used: "apple" comes before "b".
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
        Arrays.sort(w, (x, y) -> {
            int c = x.compareTo(y);
            return c != 0 ? c : Integer.compare(x.length(), y.length());
        });
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(w[i]);
        }
        out.append('\n');
        System.out.print(out);
    }
}
