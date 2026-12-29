import java.io.*;
import java.util.*;

interface Notice {
    String text();
}

class LostNotice implements Notice {
    LostNotice(String item, int room) {} // TODO
    public String text() { return ""; }
}

class MatchNotice implements Notice {
    MatchNotice(String home, String away, int hour) {}
    public String text() { return ""; }
}

class NoticeBoard {
    void pin(Notice notice) {}
    List<String> announce() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class ExamNotice implements Notice {
    static int today = 0;
    private final String subject;
    private final int on;

    ExamNotice(String subject, int days) {
        this.subject = subject;
        this.on = today + days;
    }

    public String text() {
        int left = on - today;
        return "exam " + subject + (left > 0 ? " in " + left + " days" : " is over");
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        NoticeBoard[] boards = {null, new NoticeBoard(), new NoticeBoard()};
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("day")) {
                ExamNotice.today++;
                continue;
            }
            NoticeBoard board = boards[in.nextInt()];
            switch (name) {
                case "lost" -> board.pin(new LostNotice(in.next(), in.nextInt()));
                case "match" -> board.pin(new MatchNotice(in.next(), in.next(), in.nextInt()));
                case "exam" -> board.pin(new ExamNotice(in.next(), in.nextInt()));
                default -> {
                    List<String> texts = board.announce();
                    out.append(texts.isEmpty() ? "-" : String.join("\n", texts)).append('\n');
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
