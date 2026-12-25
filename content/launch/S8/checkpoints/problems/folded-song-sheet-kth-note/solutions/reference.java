import java.io.*;
import java.util.*;

public class Main {
    static char kthNote(String sheet, long k) {
        final long cap = 1000000000000000001L;
        int n = sheet.length();
        long[] length = new long[n];
        int[] close = new int[n];
        int[] starts = new int[n];
        long[] befores = new long[n], counts = new long[n];
        int depth = 0;
        long total = 0, number = 0;
        for (int i = 0; i < n; i++) {
            char ch = sheet.charAt(i);
            if (ch >= '0' && ch <= '9') {
                number = number * 10 + (ch - '0');
            } else if (ch == '(') {
                starts[depth] = i;
                befores[depth] = total;
                counts[depth++] = number;
                total = number = 0;
            } else if (ch == ')') {
                int start = starts[--depth];
                length[start] = total;
                close[start] = i;
                long whole = total > cap / counts[depth] ? cap : total * counts[depth];
                total = Math.min(cap, befores[depth] + whole);
            } else {
                total = Math.min(cap, total + 1);
            }
        }
        number = 0;
        for (int i = 0; i < n; i++) {
            char ch = sheet.charAt(i);  // viz: step
            if (ch >= '0' && ch <= '9') {
                number = number * 10 + (ch - '0');
            } else if (ch == '(') {
                long whole = length[i] > cap / number ? cap : length[i] * number;
                number = 0;
                if (k > whole) {
                    k -= whole;
                    i = close[i];
                } else {
                    k = (k - 1) % length[i] + 1;
                }
            } else if (ch != ')') {
                if (k == 1) return ch;
                k--;
            }
        }
        return '-';
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long k = in.nextLong();
        System.out.println(kthNote(in.next(), k));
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
