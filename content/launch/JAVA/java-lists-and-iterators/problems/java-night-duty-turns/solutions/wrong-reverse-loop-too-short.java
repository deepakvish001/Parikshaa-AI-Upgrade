import java.io.*;
import java.util.*;

public class Main {
    static void apply(List<String> duty, char op, long a, int b) {
        int n = duty.size();
        if (op == 'F') Collections.rotate(duty, -(int) (a % n));
        else if (op == 'K') Collections.rotate(duty, (int) (a % n));
        else if (op == 'V') {
            for (int i = 0; i < (n - 1) / 2; i++) Collections.swap(duty, i, n - 1 - i);
        }
        else Collections.swap(duty, (int) a - 1, b - 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        List<String> duty = new ArrayList<>();
        for (int i = 0; i < n; i++) duty.add(in.next());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            char op = in.next().charAt(0);
            if (op == 'T') {
                out.append(duty.get(0)).append('\n');
                continue;
            }
            long a = 0;
            int b = 0;
            if (op != 'V') a = in.nextLong();
            if (op == 'X') b = in.nextInt();
            apply(duty, op, a, b);
        }
        out.append(String.join(" ", duty));
        System.out.println(out);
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
