import java.io.*;
import java.util.*;

public class Main {
    // Wrong: "sell" pops without checking that the pile has a box. ArrayDeque.pop()
    // on an empty deque throws NoSuchElementException.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        Deque<int[]> st = new ArrayDeque<>();  // {weight, lightest so far, its count}
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer tk = new StringTokenizer(br.readLine());
            String cmd = tk.nextToken();
            if (cmd.equals("add")) {
                int w = Integer.parseInt(tk.nextToken());
                int[] top = st.peek();
                if (top == null || w < top[1]) st.push(new int[]{w, w, 1});
                else if (w == top[1]) st.push(new int[]{w, w, top[2] + 1});
                else st.push(new int[]{w, top[1], top[2]});
            } else if (cmd.equals("sell")) {
                out.append(st.pop()[0]).append('\n');
            } else {
                int[] top = st.peek();
                if (top == null) out.append("EMPTY\n");
                else out.append(top[1]).append(' ').append(top[2]).append('\n');
            }
        }
        System.out.print(out);
    }
}
