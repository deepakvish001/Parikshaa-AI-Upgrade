import java.io.*;
import java.util.*;

public class Main {
    // to[i] for i = 1..n. Return {delivered, most forwards}.
    static int[] deliveredLetters(int n, int[] to) {
        List<List<Integer>> back = new ArrayList<>();
        for (int i = 0; i <= n; i++) back.add(new ArrayList<>());
        for (int i = 1; i <= n; i++) back.get(to[i]).add(i);
        List<Integer> order = new ArrayList<>(back.get(0));
        int[] forwards = new int[n + 1];
        int longest = 0;
        for (int head = 0; head < order.size(); head++) {
            int office = order.get(head);
            for (int before : back.get(office)) {
                forwards[before] = forwards[office] + 1;  // viz: back
                longest = Math.max(longest, forwards[before]);
                order.add(before);
            }
        }
        return new int[] {order.size(), longest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] to = new int[n + 1];
        for (int i = 1; i <= n; i++) to[i] = in.nextInt();
        int[] answer = deliveredLetters(n, to);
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
