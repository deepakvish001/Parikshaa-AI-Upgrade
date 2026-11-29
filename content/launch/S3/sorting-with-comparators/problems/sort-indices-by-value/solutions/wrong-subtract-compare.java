import java.io.*;
import java.util.*;

public class Main {
    // Bug: the comparator returns bal[i] - bal[j]. For 2 * 10^9 and -2 * 10^9 the true difference
    // is 4 * 10^9, which does not fit in an int: it wraps to a negative number, so the account
    // with 2 * 10^9 is put before the one with -2 * 10^9.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        st.nextToken();
        int n = (int) st.nval;
        int[] bal = new int[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            bal[i] = (int) st.nval;
        }
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (i, j) -> bal[i] != bal[j] ? bal[i] - bal[j] : i - j);
        StringBuilder out = new StringBuilder();
        for (int i : order) out.append(i + 1).append(' ');
        out.setCharAt(out.length() - 1, '\n');
        System.out.print(out);
    }
}
