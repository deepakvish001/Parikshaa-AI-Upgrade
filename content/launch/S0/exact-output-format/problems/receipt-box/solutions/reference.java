import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        String item = in.next();
        int p = in.nextInt();                                  // viz: read
        System.out.println("+----------------+");
        System.out.println("| Chai Stall     |");
        System.out.println("+----------------+");              // viz: box
        System.out.println("Item:\t" + item);                  // viz: item
        System.out.println("Total:\tRs. " + p + "/-");         // viz: total
        System.out.println("\"Thank you, visit again!\"");     // viz: thanks
    }
}

// Reads numbers and words from the input. You do not need to change it.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st = new StringTokenizer("");

    String next() {
        try {
            while (!st.hasMoreTokens()) {
                String line = br.readLine();
                if (line == null) return null;
                st = new StringTokenizer(line);
            }
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        return st.nextToken();
    }

    int nextInt() { return Integer.parseInt(next()); }
    long nextLong() { return Long.parseLong(next()); }
    double nextDouble() { return Double.parseDouble(next()); }
}
