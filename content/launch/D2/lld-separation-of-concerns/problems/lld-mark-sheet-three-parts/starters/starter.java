import java.io.*;
import java.util.*;

interface SheetPrinter {
    String show(MarkSheet sheet);
}

class OldMarkSheet {
    // The old function. It works, but it has only one form.
    static String line(String row) {
        String[] words = row.split(" ");
        int total = 0;
        String result = "pass";
        for (int i = 1; i < words.length; i++) {
            int mark = Integer.parseInt(words[i]);
            total += mark;
            if (mark < 33) result = "fail";
        }
        int percent = total / (words.length - 1);
        return words[0] + " total " + total + " percent " + percent + " " + result;
    }
}

class MarkSheet {
    MarkSheet(String name, List<Integer> marks) {} // TODO

    String name() { return ""; }

    int total() { return 0; }

    int percent() { return 0; }

    boolean passed() { return false; }
}

class SheetReader {
    MarkSheet read(String row) { return new MarkSheet("", new ArrayList<>()); }
}

class LongPrinter implements SheetPrinter {
    public String show(MarkSheet sheet) { return ""; }
}

class ShortPrinter implements SheetPrinter {
    public String show(MarkSheet sheet) { return ""; }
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
