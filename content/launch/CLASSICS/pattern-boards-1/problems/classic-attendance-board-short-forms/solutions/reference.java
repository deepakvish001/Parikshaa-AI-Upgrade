import java.io.*;
import java.util.*;

public class Main {
    static void go(String word, int i, String form, int run, List<String> forms) {
        String count = run > 0 ? String.valueOf(run) : "";
        if (i == word.length()) {
            forms.add(form + count);  // viz: done
            return;
        }
        go(word, i + 1, form + count + word.charAt(i), 0, forms);  // viz: keep
        go(word, i + 1, form, run + 1, forms);
    }

    // Return every short form, keeping a letter before hiding it.
    static List<String> shortForms(String word) {
        List<String> forms = new ArrayList<>();
        go(word, 0, "", 0, forms);
        return forms;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        for (String form : shortForms(in.next())) out.append(form).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
