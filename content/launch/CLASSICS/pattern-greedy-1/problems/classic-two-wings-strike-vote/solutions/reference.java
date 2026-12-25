import java.io.*;
import java.util.*;

public class Main {
    // line has only 'N' and 'T'. Return "Neem" or "Teak".
    static String lastWing(String line) {
        int n = line.length();
        ArrayDeque<Integer> neem = new ArrayDeque<>();
        ArrayDeque<Integer> teak = new ArrayDeque<>();
        for (int i = 0; i < n; i++) (line.charAt(i) == 'N' ? neem : teak).add(i);
        while (!neem.isEmpty() && !teak.isEmpty()) {
            int a = neem.poll(), b = teak.poll();
            if (a < b) neem.add(a + n);  // viz: nwin
            else teak.add(b + n);  // viz: twin
        }
        return neem.isEmpty() ? "Teak" : "Neem";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String line = in.next();
        System.out.println(lastWing(line));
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
