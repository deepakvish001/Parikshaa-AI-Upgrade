import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String name = in.next();    // the singer's name is already read
        int seat = in.nextInt();    // the seat number is already read

        System.out.println("MUSIC NIGHT");  // viz: s1
        System.out.println("Singer: " + name);  // viz: s2
        System.out.println("Seat: " + seat);  // viz: s3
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
