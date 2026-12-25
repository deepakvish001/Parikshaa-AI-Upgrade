import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        MessPoll poll = new MessPoll();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("vote")) out.append(poll.vote(in.next()));
            else if (cmd.equals("votes")) out.append(poll.votes(in.next()));
            else if (cmd.equals("top")) out.append(poll.top());
            else out.append(poll.drop(in.nextInt()));
            out.append(' ').append(poll.dishes()).append('\n');
        }
        System.out.print(out);
    }
}

class MessPoll {
    private final Map<String, Integer> count = new HashMap<>();

    int vote(String dish) {
        return count.merge(dish, 1, Integer::sum);
    }

    int votes(String dish) {
        return count.getOrDefault(dish, 0);
    }

    String top() {
        String name = "none";
        int best = 0;
        for (Map.Entry<String, Integer> e : count.entrySet()) {
            int v = e.getValue();
            if (v > best || (v == best && e.getKey().compareTo(name) < 0)) {
                best = v;
                name = e.getKey();
            }
        }
        return name;
    }

    int drop(int min) {
        int before = count.size();
        for (Map.Entry<String, Integer> e : count.entrySet()) {
            if (e.getValue() < min) count.remove(e.getKey());
        }
        return before - count.size();
    }

    int dishes() {
        return count.size();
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
