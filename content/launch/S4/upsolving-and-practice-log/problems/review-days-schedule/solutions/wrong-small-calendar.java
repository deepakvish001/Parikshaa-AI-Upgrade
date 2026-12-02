import java.io.*;
import java.util.*;

// Mistake (misread): reads the limit on d as 10^6 and keeps a counting array of that size, one box
// per day. Correct while every day is small, but a mistake on a day above 10^6 - 21 writes past the
// end of the array: ArrayIndexOutOfBoundsException.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int top = 1000000 + 22;
        int[] cnt = new int[top];
        int[] offs = {1, 3, 7, 21};
        for (int k = 0; k < m; k++) {
            int x = in.nextInt();
            for (int o : offs) cnt[x + o]++;
        }
        StringBuilder body = new StringBuilder();
        int lines = 0;
        for (int day = 0; day < top; day++) {
            if (cnt[day] > 0) {
                body.append(day).append(' ').append(cnt[day]).append('\n');
                lines++;
            }
        }
        System.out.print(lines + "\n" + body);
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
