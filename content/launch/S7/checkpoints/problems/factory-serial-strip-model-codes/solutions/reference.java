import java.io.*;
import java.util.*;

public class Main {
    static long countReadings(int top, String s) {
        long three = 0, two = 0, one = 1;
        for (int i = 0; i < s.length(); i++) {
            long now = 0;
            long[] before = {one, two, three};
            int value = 0, place = 1;
            for (int size = 1; size <= 3 && size <= i + 1; size++) {
                int start = i + 1 - size;
                value += (s.charAt(start) - '0') * place;
                place *= 10;
                if (s.charAt(start) != '0' && value <= top) now += before[size - 1];
            }
            three = two; two = one; one = now % 1000000007L;  // viz: digit
        }
        return one;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int top = in.nextInt();
        String s = in.next();
        System.out.println(countReadings(top, s));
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
