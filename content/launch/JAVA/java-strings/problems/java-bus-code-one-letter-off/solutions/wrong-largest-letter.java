import java.io.*;
import java.util.*;

public class Main {
    static String cut(String s) {
        int i = 0;
        for (int j = 1; j < s.length(); j++) if (s.charAt(j) > s.charAt(i)) i = j;
        return new StringBuilder(s).deleteCharAt(i).toString();
    }

    static String shortest(String code) {
        String a = cut(code);
        String b = cut(new StringBuilder(code).reverse().toString());
        return a.compareTo(b) <= 0 ? a : b;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) out.append(shortest(br.readLine().trim())).append('\n');
        System.out.print(out);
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
