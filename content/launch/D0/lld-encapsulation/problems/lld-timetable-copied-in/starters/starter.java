import java.io.*;
import java.util.*;

class Period {
    String subject;
    int start, end;

    Period(String subject, int start, int end) {
        this.subject = subject;
        this.start = start;
        this.end = end;
    }
}

class Timetable {
    Timetable(List<Period> periods) {} // TODO

    String at(int minute) { return ""; }

    int busy() { return 0; }

    List<Period> periods() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
public class Main {
    static String text(List<Period> periods) {
        StringJoiner row = new StringJoiner(" ").setEmptyValue("-");
        for (Period p : periods) row.add(p.subject + ":" + p.start + "-" + p.end);
        return row.toString();
    }

    static void setTimes(List<Period> periods, int i, int start, int end) {
        if (i > periods.size()) return;
        periods.get(i - 1).start = start;
        periods.get(i - 1).end = end;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<Period> draft = new ArrayList<>();
        Timetable table = new Timetable(new ArrayList<>());
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "put" -> draft.add(new Period(in.next(), in.nextInt(), in.nextInt()));
                case "edit" -> setTimes(draft, in.nextInt(), in.nextInt(), in.nextInt());
                case "smudge" -> setTimes(table.periods(), in.nextInt(), in.nextInt(), in.nextInt());
                case "drop" -> {
                    int i = in.nextInt();
                    if (i <= draft.size()) draft.remove(i - 1);
                }
                case "build" -> {
                    try {
                        table = new Timetable(draft);
                        out.append("ok\n");
                    } catch (IllegalArgumentException e) {
                        out.append("error\n");
                    }
                }
                case "at" -> out.append(table.at(in.nextInt())).append('\n');
                case "busy" -> out.append(table.busy()).append('\n');
                case "draft" -> out.append(text(draft)).append('\n');
                default -> out.append(text(table.periods())).append('\n');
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
