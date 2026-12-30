import java.io.*;
import java.util.*;

class RetryBudget {
    RetryBudget(int percent, int spare, int window) {
        // TODO: the settings, and what you must remember
    }

    void first(int now) {
    }

    boolean mayRetry(int now) {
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
