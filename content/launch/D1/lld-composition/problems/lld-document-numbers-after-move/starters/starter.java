import java.io.*;
import java.util.*;

class Document {
    boolean addSection(String name, String under) { return false; } // TODO

    boolean addParagraph(String name, String under) { return false; }

    boolean move(String name, String under, int place) { return false; }

    boolean remove(String name) { return false; }

    String numberOf(String name) { return ""; }

    List<String> outline() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Document> docs = new HashMap<>();
        Document doc = docs.computeIfAbsent("main", k -> new Document());
        for (int q = in.nextInt(); q > 0; q--) {
            String answer = "";
            switch (in.next()) {
                case "open" -> {
                    doc = docs.computeIfAbsent(in.next(), k -> new Document());
                    continue;
                }
                case "number" -> {
                    String number = doc.numberOf(in.next());
                    answer = number.isEmpty() ? "none" : number;
                }
                case "outline" -> {
                    List<String> texts = doc.outline();
                    answer = texts.isEmpty() ? "-" : String.join(" ", texts);
                }
                case "section" -> answer = doc.addSection(in.next(), in.next()) ? "yes" : "no";
                case "para" -> answer = doc.addParagraph(in.next(), in.next()) ? "yes" : "no";
                case "move" -> answer = doc.move(in.next(), in.next(), in.nextInt()) ? "yes" : "no";
                default -> answer = doc.remove(in.next()) ? "yes" : "no";
            }
            out.append(answer).append('\n');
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
