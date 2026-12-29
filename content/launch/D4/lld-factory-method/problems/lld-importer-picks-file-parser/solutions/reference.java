import java.io.*;
import java.util.*;

interface Parser {
    List<String> parse(String content);
}

class SplitParser implements Parser {
    private final char separator;

    SplitParser(char separator) { this.separator = separator; }

    public List<String> parse(String content) {
        List<String> parts = new ArrayList<>();
        for (String part : content.split(String.valueOf(separator))) {
            if (!part.isEmpty()) parts.add(part);
        }
        return parts;
    }
}

class WholeParser implements Parser {
    public List<String> parse(String content) { return List.of(content); }
}

class Importer {
    private final Map<String, List<String>> files = new HashMap<>();

    Parser createParser(String fileName) {
        int dot = fileName.lastIndexOf('.');
        String ending = dot < 0 ? "" : fileName.substring(dot + 1);
        return switch (ending) {
            case "csv" -> new SplitParser(',');
            case "list" -> new SplitParser(';');
            default -> defaultParser();
        };
    }

    Parser defaultParser() { return new WholeParser(); }

    int load(String fileName, String content) {
        List<String> parts = createParser(fileName).parse(content);
        files.put(fileName, parts);
        return parts.size();
    }

    List<String> fields(String fileName) {
        return new ArrayList<>(files.getOrDefault(fileName, List.of()));
    }
}

class OfficeImporter extends Importer {
    @Override
    Parser defaultParser() { return new SplitParser(';'); }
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
