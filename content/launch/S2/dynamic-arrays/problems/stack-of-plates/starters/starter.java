import java.io.*;
import java.util.*;

public class Main {
    // Put plate x on top of the stack. Tip: let the top be the END of the list.
    static void pushPlate(ArrayList<Long> s, long x) {
        // TODO: your code here
    }

    // Take the top plate off and return its number as text, or "EMPTY".
    static String popPlate(ArrayList<Long> s) {
        // TODO: your code here
        return "EMPTY";
    }

    // Return the number of the top plate as text without removing it, or "EMPTY".
    static String topPlate(ArrayList<Long> s) {
        // TODO: your code here
        return "EMPTY";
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
