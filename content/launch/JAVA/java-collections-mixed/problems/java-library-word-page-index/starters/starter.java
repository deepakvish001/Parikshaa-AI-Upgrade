import java.io.*;
import java.util.*;

public class Main {
// Write the class Index here.
static class Index {
    boolean add(int id, List<String> words) { return false; }
    boolean remove(int id) { return false; }
    String find(String word) { return ""; }
    String prefix(String start) { return ""; }
    String both(String a, String b) { return ""; }
}

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Index index = new Index();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                int id = in.nextInt(), k = in.nextInt();
                List<String> words = new ArrayList<>();
                for (int i = 0; i < k; i++) words.add(in.next());
                out.append(index.add(id, words) ? "yes" : "no");
            } else if (op.equals("remove")) out.append(index.remove(in.nextInt()) ? "yes" : "no");
            else if (op.equals("find")) out.append(index.find(in.next()));
            else if (op.equals("prefix")) out.append(index.prefix(in.next()));
            else {
                String a = in.next();
                out.append(index.both(a, in.next()));
            }
            out.append('\n');
        }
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
