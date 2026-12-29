import java.io.*;
import java.util.*;

interface Notice {
    String text();
}

class LostNotice implements Notice {
    private final String item;
    private final int room;

    LostNotice(String item, int room) {
        this.item = item;
        this.room = room;
    }

    public String text() { return "lost " + item + ", ask in room " + room; }
}

class MatchNotice implements Notice {
    private final String home, away;
    private final int hour;

    MatchNotice(String home, String away, int hour) {
        this.home = home;
        this.away = away;
        this.hour = hour;
    }

    public String text() { return "match " + home + " vs " + away + " at " + hour; }
}

class NoticeBoard {
    private final List<Notice> notices = new ArrayList<>();

    void pin(Notice notice) { notices.add(notice); }

    List<String> announce() {
        List<String> texts = new ArrayList<>();
        for (Notice notice : notices) texts.add(notice.text());
        return texts;
    }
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
