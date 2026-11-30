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
        Integer[] vals = new Integer[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            vals[i] = Integer.parseInt(st.sval);   // viz: read
        }
        // -3 % 2 is -1 in Java, so the odd test is "!= 0". Integer.compare(y, x) has its sides
        // swapped, which puts the bigger odd number first.
        Arrays.sort(vals, (x, y) -> {
            boolean ox = x % 2 != 0, oy = y % 2 != 0;
            if (ox != oy) return ox ? 1 : -1;
            if (!ox) return Integer.compare(x, y);
            return Integer.compare(y, x);
        });   // viz: sort
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(vals[k]);   // viz: emit
        }
        out.append('\n');
        System.out.print(out);
    }
}
