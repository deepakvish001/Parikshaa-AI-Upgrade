import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        String item = in.next();
        int p = in.nextInt();
        System.out.println("+----------------+");
        System.out.println("| Chai Stall     |");
        System.out.println("+----------------+");
        System.out.println("Item:\t" + item);
        System.out.println("Total:  Rs. " + p + "/-");   // 2 spaces typed where the tab should be
        System.out.println("\"Thank you, visit again!\"");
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
