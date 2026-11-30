import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] runs = new int[n];
        for (int i = 0; i < n; i++) runs[i] = in.nextInt();
        // A match is a "record" if it beats every match before it. The first match is always a record.
        int records = 0;
        int bestSoFar = 0;
        for (int i = 0; i < n; i++) {
            if (i == 0 || runs[i] > bestSoFar) {
                records++;
                bestSoFar = runs[i];
            }
        }
        System.out.println("records " + records + ", best " + bestSoFar);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
