import java.io.*;
import java.util.*;

// WRONG: counts with a HashMap and prints its keySet(). A HashMap gives no promise about
// order: keys come out in bucket order, which depends on the numbers' hash codes and the
// table size, not on when each member first came.
public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            st.nextToken();
            int n = (int) st.nval;
            HashMap<Integer, Integer> cnt = new HashMap<>();
            for (int i = 0; i < n; i++) {
                st.nextToken();
                cnt.merge((int) st.nval, 1, Integer::sum);
            }
            StringBuilder a = new StringBuilder(), b = new StringBuilder();
            for (Map.Entry<Integer, Integer> e : cnt.entrySet()) {
                if (a.length() > 0) { a.append(' '); b.append(' '); }
                a.append(e.getKey());
                b.append(e.getValue());
            }
            out.append(cnt.size()).append('\n').append(a).append('\n').append(b).append('\n');
        }
        System.out.print(out);
    }
}
