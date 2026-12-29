import java.io.*;
import java.util.*;

abstract class Report {
    abstract String title();

    abstract List<String> body();

    List<String> render() { return new ArrayList<>(); } // TODO
}

class SalesReport extends Report {
    String title() { return ""; }

    List<String> body() { return new ArrayList<>(); }

    void addSale(String item, long amount) {}
}

class AbsentReport extends Report {
    AbsentReport(List<String> names) {}

    String title() { return ""; }

    List<String> body() { return new ArrayList<>(); }

    void present(String name) {}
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
