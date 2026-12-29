import java.io.*;
import java.util.*;

class TokenCounter {
    static TokenCounter getInstance() { return new TokenCounter(); } // TODO

    int nextToken() { return 0; }

    int given() { return 0; }
}

class Desk {
    Desk(String name) {}

    String callNext() { return ""; }

    int lastToken() { return 0; }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Desk> desks = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("kiosk")) out.append(TokenCounter.getInstance().nextToken()).append('\n');
            else if (name.equals("given")) out.append(TokenCounter.getInstance().given()).append('\n');
            else {
                String desk = in.next();
                if (name.equals("open") || !desks.containsKey(desk)) desks.put(desk, new Desk(desk));
                if (name.equals("call")) out.append(desks.get(desk).callNext()).append('\n');
                else if (name.equals("last")) out.append(desks.get(desk).lastToken()).append('\n');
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
