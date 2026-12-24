import java.io.*;
import java.util.*;

public class Main {
    // Return the next house after house 1, house 2, ..., house n.
    static int[] nextHouses(int n, int[] left, int[] right) {
        int[] after = new int[n + 1];
        int[] stack = new int[n + 1];
        int top = 0, previous = 0;
        stack[top++] = 1;
        while (top > 0) {
            int house = stack[--top];
            after[previous] = house;  // viz: link
            previous = house;
            if (right[house] != 0) stack[top++] = right[house];
            if (left[house] != 0) stack[top++] = left[house];
        }
        int[] answer = new int[n];
        for (int i = 0; i < n; i++) answer[i] = after[i + 1];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] left = new int[n + 1];
        int[] right = new int[n + 1];
        for (int h = 1; h <= n; h++) {
            left[h] = in.nextInt();
            right[h] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : nextHouses(n, left, right)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
