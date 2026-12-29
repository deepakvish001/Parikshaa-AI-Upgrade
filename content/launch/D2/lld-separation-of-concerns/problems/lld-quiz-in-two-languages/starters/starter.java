import java.io.*;
import java.util.*;

class Result {
    final String kind; // "right", "wrong" or "closed"
    final int gained, score, lives;
    final boolean over;

    Result(String kind, int gained, int score, int lives, boolean over) {
        this.kind = kind;
        this.gained = gained;
        this.score = score;
        this.lives = lives;
        this.over = over;
    }
}

interface Presenter {
    String show(Result result);
}

class OldQuiz {
    // The old quiz. It works, but its rules read the words of the screen.
    private final String key;
    private int lives, at = 0, score = 0;
    private String last = "";

    OldQuiz(String key, int lives) {
        this.key = key;
        this.lives = lives;
    }

    String answer(String letter) {
        if (at == key.length() || lives == 0) return "the quiz is over, score " + score;
        if (key.substring(at, at + 1).equals(letter)) {
            int gained = last.startsWith("right") ? 15 : 10;
            score += gained;
            last = "right, " + gained + " points, score " + score;
        } else {
            lives--;
            last = "wrong, " + lives + (lives == 1 ? " life" : " lives") + " left";
        }
        at++;
        if (at == key.length() || lives == 0) last += " - the end, score " + score;
        return last;
    }
}

class Quiz {
    Quiz(String key, int lives) {} // TODO

    Result answer(String letter) { return new Result("closed", 0, 0, 0, true); }
}

class EnglishPresenter implements Presenter {
    public String show(Result result) { return ""; }
}

class HinglishPresenter implements Presenter {
    public String show(Result result) { return ""; }
}

// ---- The program around your classes. ----
class CodePresenter implements Presenter {
    public String show(Result r) {
        return r.kind + " " + r.gained + " " + r.score + " " + r.lives + (r.over ? " yes" : " no");
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Presenter> presenters = new LinkedHashMap<>();
        presenters.put("en", new EnglishPresenter());
        presenters.put("hi", new HinglishPresenter());
        presenters.put("code", new CodePresenter());
        Presenter chosen = presenters.get("en");
        List<Quiz> quizzes = new ArrayList<>();
        List<Result> first = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("quiz")) {
                quizzes.add(new Quiz(in.next(), in.nextInt()));
                first.add(null);
            } else if (name.equals("say")) {
                chosen = presenters.get(in.next());
            } else {
                int i = in.nextInt() - 1;
                if (name.equals("again")) {
                    out.append(first.get(i) == null ? "-" : chosen.show(first.get(i))).append('\n');
                    continue;
                }
                Result result = quizzes.get(i).answer(in.next());
                if (first.get(i) == null) first.set(i, result);
                if (name.equals("try")) out.append(chosen.show(result)).append('\n');
                else for (Presenter p : presenters.values()) out.append(p.show(result)).append('\n');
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
