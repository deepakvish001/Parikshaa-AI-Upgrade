import java.io.*;
import java.util.*;

public class Main {
    static String edit(String draft, String op, String x, String y) {
        if (op.equals("up")) return draft.toUpperCase(Locale.ROOT);
        if (op.equals("low")) return draft.toLowerCase(Locale.ROOT);
        if (op.equals("add")) return draft + x;
        return draft.replace(Character.toLowerCase(x.charAt(0)), y.charAt(0)).replace(Character.toUpperCase(x.charAt(0)), y.charAt(0));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        List<String> drafts = new ArrayList<>();
        drafts.add(in.next());
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String op = in.next();
            if (op.equals("show")) {
                out.append(drafts.get(in.nextInt())).append('\n');
                continue;
            }
            String x = in.next();
            String y = in.next();
            drafts.add(edit(drafts.get(drafts.size() - 1), op, x, y));
        }
        out.append(drafts.get(drafts.size() - 1));
        System.out.println(out);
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
