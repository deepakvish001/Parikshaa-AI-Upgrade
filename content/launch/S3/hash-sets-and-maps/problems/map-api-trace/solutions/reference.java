import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.resetSyntax();
        st.wordChars('a', 'z');
        st.wordChars('0', '9');
        st.whitespaceChars(0, ' ');
        st.nextToken();
        int q = Integer.parseInt(st.sval);
        HashMap<String, Integer> store = new HashMap<>(2 * q);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            st.nextToken();
            String op = st.sval;
            if (op.equals("size")) {
                out.append(store.size()).append('\n');   // viz: size
                continue;
            }
            st.nextToken();
            String k = st.sval;
            if (op.equals("set")) {
                st.nextToken();
                store.put(k, Integer.parseInt(st.sval));   // viz: set
            } else if (op.equals("get")) {
                // get returns null for a missing key; it never adds the key.
                Integer v = store.get(k);
                out.append(v == null ? "MISSING" : v.toString()).append('\n');   // viz: get
            } else if (op.equals("del")) {
                out.append(store.remove(k) != null ? "OK" : "MISSING").append('\n');   // viz: del
            } else {
                out.append(store.merge(k, 1, Integer::sum)).append('\n');   // viz: inc
            }
        }
        System.out.print(out);
    }
}
