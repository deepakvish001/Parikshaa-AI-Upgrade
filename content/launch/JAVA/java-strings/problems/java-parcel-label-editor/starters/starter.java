import java.io.*;
import java.util.*;

public class Main {
// Write the class Label here.
static class Label {
    Label(String start) {}
    boolean add(int pos, String piece) { return false; }
    boolean drop(int pos) { return false; }
    void flip() {}
    String text() { return ""; }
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
