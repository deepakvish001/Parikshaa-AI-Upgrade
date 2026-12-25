import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        Wagon[] train = new Wagon[n + 1];
        Wagon[] register = new Wagon[n + 1];
        for (int i = 1; i <= n; i++) {
            train[i] = new Wagon(i, in.nextInt());
            register[i] = train[i];
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int op = in.nextInt(), i = in.nextInt();
            if (op == 1) {
                int j = in.nextInt();
                Yard.swapLoads(train[i], train[j]);
                out.append(train[i].load).append(' ').append(train[j].load).append(' ').append(register[i].load).append(' ').append(register[j].load);
            } else if (op == 2) {
                Yard.add(register[i], in.nextInt());
                out.append(train[i].load).append(' ').append(register[i].load);
            } else {
                register[i] = Yard.emptyCopy(register[i]);
                out.append(train[i].load).append(' ').append(register[i].load).append(' ').append(register[i].number);
            }
            out.append('\n');
        }
        for (int i = 1; i <= n; i++) out.append(train[i].load).append(i < n ? " " : "\n");
        for (int i = 1; i <= n; i++) out.append(register[i].load).append(i < n ? " " : "\n");
        System.out.print(out);
    }
}

class Wagon {
    int number;
    int load;

    Wagon(int number, int load) {
        this.number = number;
        this.load = load;
    }
}

class Yard {
    static void swapLoads(Wagon a, Wagon b) {
        a.load += b.load;
        b.load = a.load - b.load;
        a.load -= b.load;
    }

    static void add(Wagon w, int k) {
        w.load = Math.max(0, w.load + k);
    }

    static Wagon emptyCopy(Wagon w) {
        return new Wagon(w.number, 0);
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
