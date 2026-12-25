import java.io.*;
import java.util.*;

public class Main {
    // medals[i] and mentor[i] belong to student i, for i = 1..n. Return {length, students}.
    static int[] risingLine(int n, int[] medals, int[] mentor) {
        int[] line = new int[n + 1];
        Arrays.fill(line, 1);
        for (int i = 2; i <= n; i++) {
            int boss = mentor[i];
            if (medals[i] > medals[boss]) {
                line[i] = line[boss] + 1;  // viz: grow
            }
        }
        int top = 0, students = 0;
        for (int i = 1; i <= n; i++) {
            if (line[i] > top) {
                top = line[i];
                students = 0;
            }
            if (line[i] == top) students++;
        }
        return new int[] {top, students};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] medals = new int[n + 1];
        int[] mentor = new int[n + 1];
        for (int i = 1; i <= n; i++) medals[i] = in.nextInt();
        for (int i = 2; i <= n; i++) mentor[i] = in.nextInt();
        int[] answer = risingLine(n, medals, mentor);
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
