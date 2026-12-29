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
    private final String student;
    private final List<Move> history = new ArrayList<>();
    private String centre = "";
    private State state = State.DRAFT;

    ExamForm(String student) { this.student = student; }

    Result setCentre(String who, String centre) {
        if (state != State.DRAFT) return Result.WRONG_STATE;
        if (!who.equals(student)) return Result.WRONG_PERSON;
        this.centre = centre;
        return Result.OK;
    }

    Result submit(String who) {
        if (state != State.DRAFT) return Result.WRONG_STATE;
        if (!who.equals(student)) return Result.WRONG_PERSON;
        if (centre.isEmpty()) return Result.NO_CENTRE;
        return move(who, State.SUBMITTED);
    }

    Result correct(String who, String centre) {
        if (state != State.SUBMITTED) return Result.WRONG_STATE;
        if (!who.equals(student)) return Result.WRONG_PERSON;
        this.centre = centre;
        return move(who, State.CORRECTED);
    }

    Result lock(String who) {
        if (state != State.SUBMITTED && state != State.CORRECTED) return Result.WRONG_STATE;
        if (who.equals(student)) return Result.WRONG_PERSON;
        return move(who, State.LOCKED);
    }

    Result unlock(String who) {
        if (state != State.LOCKED) return Result.WRONG_STATE;
        Move locked = history.get(history.size() - 1);
        if (!who.equals(locked.who)) return Result.WRONG_PERSON;
        return move(who, locked.before);
    }

    State state() { return state; }

    String centre() { return centre; }

    List<Move> history() { return new ArrayList<>(history); }

    private Result move(String who, State after) {
        history.add(new Move(who, state, after));
        state = after;
        return Result.OK;
    }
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
