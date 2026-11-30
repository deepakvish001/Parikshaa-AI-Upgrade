import java.io.*;
import java.util.*;

public class Main {
    record Pair(String word, int count) {}

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.resetSyntax();
        st.wordChars('a', 'z');
        st.wordChars('0', '9');
        st.whitespaceChars(0, ' ');
        st.nextToken();
        int n = Integer.parseInt(st.sval);
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            words[i] = st.sval;
        }
        Arrays.sort(words);
        // Equal words now form runs; each run gives 1 (word, count) pair.
        List<Pair> pairs = new ArrayList<>();
        for (int k = 0; k < n;) {
            int j = k;
            while (j < n && words[j].equals(words[k])) j++;
            pairs.add(new Pair(words[k], j - k));   // viz: count
            k = j;
        }
        // Integer.compare(b.count, a.count) has its sides swapped: the bigger count first.
        pairs.sort((a, b) -> {
            if (a.count() != b.count()) return Integer.compare(b.count(), a.count());
            return a.word().compareTo(b.word());
        });   // viz: sort
        StringBuilder out = new StringBuilder();
        for (Pair p : pairs) {
            out.append(p.word()).append(' ').append(p.count()).append('\n');   // viz: emit
        }
        System.out.print(out);
    }
}
