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

// Write the class MessPoll here.
class MessPoll {
    int vote(String dish) { return 0; }
    int votes(String dish) { return 0; }
    String top() { return ""; }
    int drop(int min) { return 0; }
    int dishes() { return 0; }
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
