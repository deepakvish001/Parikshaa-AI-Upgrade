import java.io.*;
import java.util.*;

interface Parser {
    List<String> parse(String content);
}

class SplitParser implements Parser {
    SplitParser(char separator) {} // TODO

    public List<String> parse(String content) { return new ArrayList<>(); }
}

class WholeParser implements Parser {
    public List<String> parse(String content) { return new ArrayList<>(); }
}

class Importer {
    Parser createParser(String fileName) { return null; }

    Parser defaultParser() { return null; }

    int load(String fileName, String content) { return 0; }

    List<String> fields(String fileName) { return new ArrayList<>(); }
}

class OfficeImporter extends Importer {
}

// ---- The program around your classes. ----
class LengthParser implements Parser {
    public List<String> parse(String content) { return List.of(String.valueOf(content.length())); }
}

class AuditImporter extends Importer {
    int asked = 0;

    @Override
    Parser createParser(String fileName) {
        return fileName.endsWith(".log") ? new WholeParser() : super.createParser(fileName);
    }

    @Override
    Parser defaultParser() {
        asked++;
        return new LengthParser();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        AuditImporter audit = new AuditImporter();
        Map<String, Importer> importers = Map.of("plain", new Importer(), "office", new OfficeImporter(), "audit", audit);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "load" -> out.append(importers.get(in.next()).load(in.next(), in.next()));
                case "fields" -> {
                    List<String> got = importers.get(in.next()).fields(in.next());
                    out.append(got.isEmpty() ? "-" : String.join(" ", got));
                    got.add("changed");
                }
                default -> out.append(audit.asked);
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
