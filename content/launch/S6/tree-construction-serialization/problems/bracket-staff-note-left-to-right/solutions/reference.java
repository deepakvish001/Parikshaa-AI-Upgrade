import java.io.*;
import java.util.*;

public class Main {
    // Return the badge numbers in roll call order.
    static List<Integer> noteOrder(String note) {
        List<Integer> order = new ArrayList<>();
        int size = note.length(), top = 0, i = 0;
        int[] value = new int[size], groups = new int[size];
        while (i < size) {
            char c = note.charAt(i);
            if (c >= '0' && c <= '9') {
                int v = 0;
                while (i < size && note.charAt(i) >= '0' && note.charAt(i) <= '9') v = v * 10 + (note.charAt(i++) - '0');
                value[top] = v;
                groups[top++] = 0;
                continue;
            }
            if (c == '(' && note.charAt(i + 1) == ')') {
                order.add(value[top - 1]);
                groups[top - 1] = 1;
                i += 2;
                continue;
            }
            if (c == ')') {
                top--;
                if (groups[top] == 0) order.add(value[top]);  // viz: leaf
                if (++groups[top - 1] == 1) {
                    order.add(value[top - 1]);  // viz: call
                }
            }
            i++;
        }
        if (groups[0] == 0) order.add(value[0]);
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String note = in.next();
        StringBuilder out = new StringBuilder();
        for (int x : noteOrder(note)) out.append(x).append(' ');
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
