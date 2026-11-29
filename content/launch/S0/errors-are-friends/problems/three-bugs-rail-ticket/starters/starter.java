import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        String name = in.next();     // the passenger's name is already read
        int train = in.nextInt();    // the train number is already read
        String coach = in.next();    // the coach is already read

        // this runs, but gives a Wrong Answer: find and fix the 3 bugs
        System.out.println("DEBUG name=" + name + " train=" + train + " coach=" + coach);
        System.out.println("Passenger: " + name);
        System.out.println("Train: " + coach);
        System.out.println("Coch: " + train);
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
