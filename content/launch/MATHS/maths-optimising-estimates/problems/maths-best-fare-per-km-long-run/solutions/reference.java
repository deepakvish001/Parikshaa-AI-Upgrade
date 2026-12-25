import java.io.*;
import java.util.*;

public class Main {
    static long[] bestRate(int L, int[] fare, int[] km) {
        int n = fare.length;
        long top = 0, bottom = 1;
        for (int i = 0; i + L <= n; i++) {
            long money = 0, road = 0;
            for (int j = i; j < n && j < i + 2 * L - 1; j++) {
                money += fare[j];
                road += km[j];
                if (j - i + 1 >= L) {
                    if (money * bottom > top * road) {  // viz: stretch
                        top = money;
                        bottom = road;
                    }
                }
            }
        }
        long a = top, b = bottom;
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return new long[] {top / a, bottom / a};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        int[] fare = new int[n];
        int[] km = new int[n];
        for (int i = 0; i < n; i++) fare[i] = in.nextInt();
        for (int i = 0; i < n; i++) km[i] = in.nextInt();
        long[] answer = bestRate(L, fare, km);
        System.out.println(answer[0] + " " + answer[1]);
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
