import java.io.*;
import java.util.*;

public class Main {
    // Bug: inc does store.get(k) + 1. For a key that is not in the map, get returns null, and
    // unboxing null to int throws a NullPointerException: the program crashes.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.resetSyntax();
        st.wordChars('a', 'z');
        st.wordChars('0', '9');
        st.whitespaceChars(0, ' ');
        st.nextToken();
        int q = Integer.parseInt(st.sval);
        HashMap<String, Integer> store = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            st.nextToken();
            String op = st.sval;
            if (op.equals("size")) {
                out.append(store.size()).append('\n');
                continue;
            }
            st.nextToken();
            String k = st.sval;
            if (op.equals("set")) {
                st.nextToken();
                store.put(k, Integer.parseInt(st.sval));
            } else if (op.equals("get")) {
                Integer v = store.get(k);
                out.append(v == null ? "MISSING" : v.toString()).append('\n');
            } else if (op.equals("del")) {
                out.append(store.remove(k) != null ? "OK" : "MISSING").append('\n');
            } else {
                int v = store.get(k) + 1;
                store.put(k, v);
                out.append(v).append('\n');
            }
        }
        System.out.print(out);
    }
}
