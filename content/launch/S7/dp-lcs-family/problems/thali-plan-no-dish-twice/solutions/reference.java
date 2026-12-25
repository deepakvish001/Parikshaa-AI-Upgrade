import java.io.*;
import java.util.*;

public class Main {
    static void push(int[] top, int value, int letter) {
        if (value > top[0]) {
            if (letter != top[1]) { top[2] = top[0]; top[3] = top[1]; }
            top[0] = value;
            top[1] = letter;
        } else if (value > top[2] && letter != top[1]) {
            top[2] = value;
            top[3] = letter;
        }
    }

    static int variedPlan(int[] score, String a, String b) {
        char[] t = b.toCharArray();
        int[][] column = new int[t.length][4];
        int answer = 0;
        for (char x : a.toCharArray()) {
            int[] left = new int[4];
            for (int j = 0; j < t.length; j++) {
                int[] old = column[j];
                int value = 0;
                if (x == t[j]) value = score[x - 'a'] + (left[1] != x ? left[0] : left[2]);  // viz: match
                push(left, old[0], old[1]);
                push(left, old[2], old[3]);
                if (value > 0) push(old, value, x);
                answer = Math.max(answer, value);
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] score = new int[26];
        for (int i = 0; i < 26; i++) score[i] = in.nextInt();
        String a = in.next();
        String b = in.next();
        System.out.println(variedPlan(score, a, b));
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
