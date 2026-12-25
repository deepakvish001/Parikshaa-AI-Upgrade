import java.io.*;
import java.util.*;

public class Main {
    static class Label {
        private final StringBuilder sb;

        Label(String start) {
            sb = new StringBuilder(start);
        }

        boolean add(int pos, String piece) {
            if (pos < 0 || pos > sb.length()) return false;
            sb.insert(pos, new StringBuilder(piece).reverse());
            return true;
        }

        boolean drop(int pos) {
            if (pos < 0 || pos >= sb.length()) return false;
            sb.deleteCharAt(pos);
            return true;
        }

        void flip() {
            sb.reverse();
        }

        String text() {
            return sb.toString();
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        Label a = new Label(br.readLine().trim());
        Label b = new Label(br.readLine().trim());
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] p = br.readLine().trim().split(" ");
            Label l = p[1].equals("A") ? a : b;
            boolean ok = true;
            if (p[0].equals("add")) ok = l.add(Integer.parseInt(p[2]), p[3]);
            else if (p[0].equals("drop")) ok = l.drop(Integer.parseInt(p[2]));
            else l.flip();
            out.append(!ok ? "no" : l.text().isEmpty() ? "-" : l.text()).append('\n');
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
