import java.io.*;
import java.util.*;

interface Document {
    String title();

    int lineCount();
}

class Printer {
    private final int linesPerSheet;
    private int sheets = 0;
    private String last = "-";

    Printer(int linesPerSheet) { this.linesPerSheet = linesPerSheet; }

    int printDocument(Document document) {
        int needed = (document.lineCount() + linesPerSheet - 1) / linesPerSheet;
        sheets += needed;
        last = document.title();
        return needed;
    }

    int sheetsUsed() { return sheets; }

    String lastTitle() { return last; }
}

// ---- The program around your classes. ----
class Paper implements Document {
    String name;
    int lines = 0;

    Paper(String name) { this.name = name; }

    public String title() { return name; }

    public int lineCount() { return lines; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Paper> papers = new HashMap<>();
        for (String s : new String[] {"a", "b", "c"}) papers.put(s, new Paper(s));
        Printer[] printers = {null, new Printer(10), new Printer(25)};
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "write" -> papers.get(in.next()).lines += in.nextInt();
                case "clear" -> papers.get(in.next()).lines = 0;
                case "rename" -> papers.get(in.next()).name = in.next();
                case "print" -> out.append(printers[in.nextInt()].printDocument(papers.get(in.next()))).append('\n');
                case "used" -> out.append(printers[in.nextInt()].sheetsUsed()).append('\n');
                default -> out.append(printers[in.nextInt()].lastTitle()).append('\n');
            }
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
