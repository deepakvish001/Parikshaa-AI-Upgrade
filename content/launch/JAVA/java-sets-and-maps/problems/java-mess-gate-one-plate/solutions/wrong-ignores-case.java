import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        MessGate lunch = new MessGate();
        MessGate dinner = new MessGate();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String meal = in.next();
            String name = in.next();
            MessGate gate = meal.equals("L") ? lunch : dinner;
            boolean fresh = gate.enter(name);
            out.append(fresh ? "yes " : "no ").append(gate.count()).append('\n');
        }
        out.append(lunch.count()).append(' ').append(dinner.count());
        System.out.println(out);
    }
}

class MessGate {
    private final Set<String> names = new HashSet<>();

    boolean enter(String name) {
        return names.add(name.toLowerCase());
    }

    int count() {
        return names.size();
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
