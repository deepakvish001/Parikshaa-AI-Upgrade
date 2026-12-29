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

class Quiz {
    private final String key;
    private int lives, at = 0, score = 0;
    private boolean lastRight = false;

    Quiz(String key, int lives) {
        this.key = key;
        this.lives = lives;
    }

    Result answer(String letter) {
        if (over()) return result("closed", 0);
        boolean right = key.substring(at, at + 1).equals(letter);
        int gained = !right ? 0 : lastRight ? 15 : 10;
        score += gained;
        if (!right) lives--;
        lastRight = right;
        at++;
        return result(right ? "right" : "wrong", gained);
    }

    private boolean over() { return at == key.length() || lives == 0; }

    private Result result(String kind, int gained) { return new Result(kind, gained, score, lives, over()); }
}

class EnglishPresenter implements Presenter {
    public String show(Result r) {
        if (r.kind.equals("closed")) return "the quiz is over, score " + r.score;
        String text = r.kind.equals("right")
                ? "right, " + r.gained + " points, score " + r.score
                : "wrong, " + r.lives + (r.lives == 1 ? " life" : " lives") + " left";
        return r.over ? text + " - the end, score " + r.score : text;
    }
}

class HinglishPresenter implements Presenter {
    public String show(Result r) {
        if (r.kind.equals("closed")) return "quiz khatam hai, score " + r.score;
        String text = r.kind.equals("right")
                ? "sahi, " + r.gained + " ank, score " + r.score
                : "galat, " + r.lives + " jaan baaki";
        return r.over ? text + " - samaapt, score " + r.score : text;
    }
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
