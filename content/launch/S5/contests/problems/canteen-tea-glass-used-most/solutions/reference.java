import java.io.*;
import java.util.*;

public class Main {
    // kind[i] is 1 (take) or 2 (return), student[i] is who. Return {glasses, most}.
    static int[] glassUse(int q, int[] kind, int[] student) {
        int[] pile = new int[q];
        int[] uses = new int[q];
        int[] held = new int[100001];
        int top = 0, glasses = 0, most = 0;
        for (int i = 0; i < q; i++) {
            if (kind[i] == 1) {
                if (top == 0) pile[top++] = glasses++;
                int g = pile[--top];
                uses[g]++;
                most = Math.max(most, uses[g]);
                held[student[i]] = g;  // viz: take
            } else {
                pile[top++] = held[student[i]];  // viz: back
            }
        }
        return new int[] {glasses, most};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] kind = new int[q];
        int[] student = new int[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.nextInt();
            student[i] = in.nextInt();
        }
        int[] answer = glassUse(q, kind, student);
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
