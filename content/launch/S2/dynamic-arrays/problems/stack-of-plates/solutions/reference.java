import java.io.*;
import java.util.*;

public class Main {
    // Put plate x on top of the stack: the top is the END of the list.
    static void pushPlate(ArrayList<Long> s, long x) {
        s.add(x);  // viz: push
    }

    // Take the top plate off and return its number as text, or EMPTY.
    static String popPlate(ArrayList<Long> s) {
        if (s.isEmpty()) return "EMPTY";
        long x = s.remove(s.size() - 1);  // viz: pop
        return String.valueOf(x);
    }

    // Return the number of the top plate as text without removing it, or EMPTY.
    static String topPlate(ArrayList<Long> s) {
        if (s.isEmpty()) return "EMPTY";
        long x = s.get(s.size() - 1);  // viz: top
        return String.valueOf(x);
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
