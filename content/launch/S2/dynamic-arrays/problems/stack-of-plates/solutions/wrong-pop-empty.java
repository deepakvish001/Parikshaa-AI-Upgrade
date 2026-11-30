import java.io.*;
import java.util.*;

public class Main {
    static void pushPlate(ArrayList<Long> s, long x) {
        s.add(x);
    }

    // Wrong: forgets the empty check. On an empty stack s.size() - 1 is -1, and
    // s.remove(-1) throws IndexOutOfBoundsException.
    static String popPlate(ArrayList<Long> s) {
        long x = s.remove(s.size() - 1);
        return String.valueOf(x);
    }

    static String topPlate(ArrayList<Long> s) {
        if (s.isEmpty()) return "EMPTY";
        return String.valueOf(s.get(s.size() - 1));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        ArrayList<Long> s = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("push")) pushPlate(s, in.nextLong());
            else if (op.equals("pop")) out.append(popPlate(s)).append('\n');
            else if (op.equals("top")) out.append(topPlate(s)).append('\n');
            else out.append(s.size()).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
