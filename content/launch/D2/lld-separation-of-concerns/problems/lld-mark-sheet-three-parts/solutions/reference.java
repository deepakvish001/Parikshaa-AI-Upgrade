import java.io.*;
import java.util.*;

interface SheetPrinter {
    String show(MarkSheet sheet);
}

class MarkSheet {
    private static final int PASS_MARK = 33;
    private final String name;
    private final List<Integer> marks;

    MarkSheet(String name, List<Integer> marks) {
        this.name = name;
        this.marks = new ArrayList<>(marks);
    }

    String name() { return name; }

    int total() {
        int sum = 0;
        for (int mark : marks) sum += mark;
        return sum;
    }

    int percent() { return total() / marks.size(); }

    boolean passed() { return Collections.min(marks) >= PASS_MARK; }

    String resultWord() { return passed() ? "pass" : "fail"; }
}

class SheetReader {
    MarkSheet read(String row) {
        String[] words = row.split(" ");
        List<Integer> marks = new ArrayList<>();
        for (int i = 1; i < words.length; i++) marks.add(Integer.parseInt(words[i]));
        return new MarkSheet(words[0], marks);
    }
}

class LongPrinter implements SheetPrinter {
    public String show(MarkSheet sheet) {
        return sheet.name() + " total " + sheet.total() + " percent " + sheet.percent() + " " + sheet.resultWord();
    }
}

class ShortPrinter implements SheetPrinter {
    public String show(MarkSheet sheet) {
        return sheet.name() + " " + sheet.percent() + "% " + sheet.resultWord();
    }
}

// ---- The program around your classes. ----
class BoardPrinter implements SheetPrinter {
    public String show(MarkSheet sheet) {
        return sheet.total() + " " + sheet.name() + (sheet.passed() ? " pass" : " fail");
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Map<String, SheetPrinter> printers = new HashMap<>();
        printers.put("long", new LongPrinter());
        printers.put("short", new ShortPrinter());
        printers.put("board", new BoardPrinter());
        SheetReader reader = new SheetReader();
        List<MarkSheet> sheets = new ArrayList<>();
        List<Integer> marks = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] parts = in.readLine().trim().split(" ", 2);
            if (parts[0].equals("row")) {
                sheets.add(reader.read(parts[1]));
            } else if (parts[0].equals("made")) {
                String[] words = parts[1].split(" ");
                marks.clear();
                for (int i = 1; i < words.length; i++) marks.add(Integer.parseInt(words[i]));
                sheets.add(new MarkSheet(words[0], marks));
            } else {
                MarkSheet sheet = sheets.get(Integer.parseInt(parts[1]) - 1);
                out.append(printers.get(parts[0]).show(sheet)).append('\n');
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
