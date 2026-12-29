import java.io.*;
import java.util.*;

enum State { DRAFT, SUBMITTED, CORRECTED, LOCKED }

enum Result { OK, WRONG_STATE, WRONG_PERSON, NO_CENTRE }

class Move {
    final String who;
    final State before, after;

    Move(String who, State before, State after) {
        this.who = who;
        this.before = before;
        this.after = after;
    }
}

class ExamForm {
    ExamForm(String student) {} // TODO

    Result setCentre(String who, String centre) { return Result.WRONG_STATE; }

    Result submit(String who) { return Result.WRONG_STATE; }

    Result correct(String who, String centre) { return Result.WRONG_STATE; }

    Result lock(String who) { return Result.WRONG_STATE; }

    Result unlock(String who) { return Result.WRONG_STATE; }

    State state() { return State.DRAFT; }

    String centre() { return ""; }

    List<Move> history() { return new ArrayList<>(); }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, ExamForm> forms = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), id = in.next();
            ExamForm form = forms.get(id);
            switch (command) {
                case "form" -> forms.put(id, new ExamForm(in.next()));
                case "state" -> out.append(form.state()).append(' ')
                    .append(form.centre().isEmpty() ? "-" : form.centre()).append('\n');
                case "history" -> {
                    List<Move> got = form.history();
                    StringJoiner words = new StringJoiner(" ").setEmptyValue("-");
                    for (Move m : got) words.add(m.who + ":" + m.before + ">" + m.after);
                    out.append(words).append('\n');
                    got.clear();
                }
                case "centre" -> out.append(form.setCentre(in.next(), in.next())).append('\n');
                case "correct" -> out.append(form.correct(in.next(), in.next())).append('\n');
                case "submit" -> out.append(form.submit(in.next())).append('\n');
                case "lock" -> out.append(form.lock(in.next())).append('\n');
                default -> out.append(form.unlock(in.next())).append('\n');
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
