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
        int n = Integer.parseInt(st.sval);
        HashMap<String, Integer> cnt = new HashMap<>(2 * n);
        int best = 0;
        for (int i = 0; i < n; i++) {
            st.nextToken();
            char[] c = st.sval.toCharArray();
            // Anagrams have the same letters, so they sort to the same key.
            Arrays.sort(c);
            String key = new String(c);   // viz: key
            int now = cnt.merge(key, 1, Integer::sum);   // viz: add
            best = Math.max(best, now);
        }
        StringBuilder out = new StringBuilder();
        out.append(cnt.size()).append(' ').append(best).append('\n');   // viz: answer
        System.out.print(out);
    }
}
