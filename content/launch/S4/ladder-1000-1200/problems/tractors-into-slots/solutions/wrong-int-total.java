import java.io.*;
import java.util.*;

// Mistake: keeps the total in an int. A total above 2^31 - 1 wraps around and prints a wrong
// (often negative) number.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        List<Long> list = new ArrayList<>(n);
        for (int i = 0; i < n; i++) list.add(in.nextLong());
        Collections.sort(list);
        int total = 0;
        for (int i = 0; i < n; i++) total += (int) Math.abs(list.get(i) - (i + 1));
        System.out.println(total);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
