import java.io.*;
import java.util.*;

class RetryBudget {
    private final int percent, spare, window;
    private final Deque<Integer> calls = new ArrayDeque<>();
    private final Deque<Integer> used = new ArrayDeque<>();

    RetryBudget(int percent, int spare, int window) {
        this.percent = percent;
        this.spare = spare;
        this.window = window;
    }

    void first(int now) {
        calls.addLast(now);
    }

    private void forget(Deque<Integer> times, int now) {
        while (!times.isEmpty() && now - times.peekFirst() >= window) times.removeFirst();
    }

    boolean mayRetry(int now) {
        forget(calls, now);
        forget(used, now);
        int allowed = Math.max(spare, calls.size() * percent / 100);
        if (used.size() >= allowed) return false;
        used.addLast(now);
        return true;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        RetryBudget budget = new RetryBudget(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        Set<String> stopped = new HashSet<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("pay")) {
                budget.first(now);
            } else if (!stopped.contains(w[2])) {
                boolean again = budget.mayRetry(now);
                if (!again) stopped.add(w[2]);
                out.append(w[2]).append(again ? " retry\n" : " stop\n");
            }
        }
        System.out.print(out);
    }
}
