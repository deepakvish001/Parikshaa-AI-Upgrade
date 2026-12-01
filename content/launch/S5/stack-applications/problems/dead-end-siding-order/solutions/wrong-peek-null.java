import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the loop compares st.peek() with p[j] without checking that the siding is
    // not empty. When the last coach in the siding leaves, peek() returns null, and
    // comparing null with an int unboxes it and throws NullPointerException.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int n = Integer.parseInt(br.readLine().trim());
            StringTokenizer tk = new StringTokenizer(br.readLine());
            int[] p = new int[n + 1];
            for (int i = 0; i < n; i++) p[i] = Integer.parseInt(tk.nextToken());
            Deque<Integer> st = new ArrayDeque<>();
            StringBuilder moves = new StringBuilder();
            int j = 0;
            for (int i = 1; i <= n; i++) {
                st.push(i);
                moves.append('I');
                while (st.peek() == p[j]) {
                    st.pop();
                    moves.append('O');
                    j++;
                }
            }
            out.append(st.isEmpty() ? moves.toString() : "NO").append('\n');
        }
        System.out.print(out);
    }
}
