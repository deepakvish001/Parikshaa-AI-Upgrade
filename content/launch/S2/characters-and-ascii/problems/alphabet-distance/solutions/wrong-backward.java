import java.io.*;
import java.util.*;

public class Main {
    // Wrong: (a - b + 26) % 26 is the distance going BACKWARD from a to b.
    static int forwardDistance(char a, char b) {
        int pa = a - 'a';
        int pb = b - 'a';
        return (pa - pb + 26) % 26;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            char a = in.next().charAt(0);
            char b = in.next().charAt(0);
            out.append(forwardDistance(a, b)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next(), in.nextInt() or in.nextLong().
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
