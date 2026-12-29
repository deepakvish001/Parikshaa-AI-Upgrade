import java.io.*;
import java.util.*;

class Email {
    private final List<String> to, cc, lines;
    private final String subject;

    Email(List<String> to, List<String> cc, String subject, List<String> lines) {
        this.to = new ArrayList<>(to);
        this.cc = new ArrayList<>(cc);
        this.subject = subject;
        this.lines = new ArrayList<>(lines);
    }

    private static String words(List<String> a) { return a.isEmpty() ? "-" : String.join(" ", a); }

    String show() {
        return "to " + words(to) + " cc " + words(cc) + " subject " + subject + " body " + words(lines);
    }
}

class EmailBuilder {
    private final List<String> to = new ArrayList<>();
    private final List<String> cc = new ArrayList<>();
    private final List<String> lines = new ArrayList<>();
    private String subject = "no-subject";

    EmailBuilder to(String name) {
        to.add(name);
        return this;
    }

    EmailBuilder cc(String name) {
        cc.add(name);
        return this;
    }

    EmailBuilder subject(String word) {
        subject = word;
        return this;
    }

    EmailBuilder line(String word) {
        lines.add(word);
        return this;
    }

    Email build() {
        if (to.isEmpty()) throw new IllegalArgumentException("an email needs a receiver");
        return new Email(to, cc, subject, lines);
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, EmailBuilder> drafts = new HashMap<>();
        for (String d : List.of("a", "b", "c")) drafts.put(d, new EmailBuilder());
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), d = in.next();
            EmailBuilder draft = drafts.get(d);
            switch (name) {
                case "new" -> drafts.put(d, new EmailBuilder());
                case "to" -> draft.to(in.next());
                case "cc" -> draft.cc(in.next());
                case "subject" -> draft.subject(in.next());
                case "line" -> draft.line(in.next());
                case "hurry" -> draft.to(in.next()).subject(in.next()).line("reply-soon");
                default -> {
                    try {
                        out.append(draft.build().show()).append('\n');
                    } catch (IllegalArgumentException e) {
                        out.append("refused\n");
                    }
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
