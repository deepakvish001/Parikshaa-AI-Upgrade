import java.io.*;
import java.util.*;

abstract class Report {
    abstract String title();

    abstract List<String> body();

    List<String> render() {
        List<String> body = body();
        List<String> lines = new ArrayList<>();
        lines.add("== " + title() + " ==");
        for (int i = 0; i < body.size(); i++) lines.add((i + 1) + ". " + body.get(i));
        if (body.isEmpty()) lines.add("nothing to report");
        lines.add("-- " + body.size() + " lines --");
        return lines;
    }
}

class SalesReport extends Report {
    private final Map<String, Long> sums = new LinkedHashMap<>();

    String title() { return "sales"; }

    List<String> body() {
        List<String> lines = new ArrayList<>();
        sums.forEach((item, sum) -> lines.add(item + " " + sum));
        return lines;
    }

    void addSale(String item, long amount) { sums.merge(item, amount, Long::sum); }
}

class AbsentReport extends Report {
    private final List<String> names;
    private final Set<String> here = new HashSet<>();

    AbsentReport(List<String> names) { this.names = new ArrayList<>(names); }

    String title() { return "absent"; }

    List<String> body() {
        List<String> lines = new ArrayList<>(names);
        lines.removeIf(here::contains);
        return lines;
    }

    void present(String name) { here.add(name); }
}

// ---- The program around your classes. ----
class VisitsReport extends Report {
    private int calls = 0;

    String title() { return "visits"; }

    List<String> body() { return List.of("asked " + ++calls); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        List<String> names = new ArrayList<>();
        SalesReport sales = new SalesReport();
        AbsentReport absent = new AbsentReport(names);
        Report visits = new VisitsReport();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] w = in.readLine().trim().split(" ");
            switch (w[0]) {
                case "sale" -> sales.addSale(w[1], Long.parseLong(w[2]));
                case "class" -> {
                    names = new ArrayList<>(Arrays.asList(w).subList(1, w.length));
                    absent = new AbsentReport(names);
                }
                case "present" -> absent.present(w[1]);
                case "join" -> names.add(w[1]);
                default -> {
                    Report report = w[1].equals("sales") ? sales : w[1].equals("absent") ? absent : visits;
                    for (String text : report.render()) out.append(text).append('\n');
                }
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
