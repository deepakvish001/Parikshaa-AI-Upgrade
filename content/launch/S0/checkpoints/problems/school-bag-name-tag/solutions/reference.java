import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int cls = in.nextInt();   // the class number is already read
        String sec = in.next();   // the section letter is already read
        int roll = in.nextInt();   // the roll number is already read  // viz: read

        System.out.println(cls + "-" + sec + "/" + roll);  // viz: code
        System.out.println("Class " + cls + ", Section " + sec + ", Roll " + roll);  // viz: words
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
