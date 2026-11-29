import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedInputStream(System.in, 1 << 16));
        st.resetSyntax();
        st.wordChars('-', '-');
        st.wordChars('0', '9');
        st.whitespaceChars(0, ' ');
        st.nextToken();
        int n = Integer.parseInt(st.sval);
        long[] l = new long[n];
        long[] r = new long[n];
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            l[i] = Long.parseLong(st.sval);
            st.nextToken();
            r[i] = Long.parseLong(st.sval);
            order[i] = i;   // viz: read
        }
        // Long.compare returns -1, 0 or 1 by comparing, so it never overflows. Swapping the 2
        // sides in Long.compare(l[b], l[a]) puts the later start first.
        Arrays.sort(order, (a, b) -> {
            if (r[a] != r[b]) return Long.compare(r[a], r[b]);
            if (l[a] != l[b]) return Long.compare(l[b], l[a]);
            return Integer.compare(a, b);
        });   // viz: sort
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(order[k] + 1);   // viz: emit
        }
        out.append('\n');
        System.out.print(out);
    }
}
