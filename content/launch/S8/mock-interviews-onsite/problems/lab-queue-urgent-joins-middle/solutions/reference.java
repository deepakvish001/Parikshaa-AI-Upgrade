import java.io.*;
import java.util.*;

public class Main {
    // kinds[i] is 'J', 'U' or 'S'; xs[i] is 0 for 'S'. Return the answers of the S events.
    static List<Integer> serveTokens(char[] kinds, int[] xs) {
        ArrayDeque<Integer> front = new ArrayDeque<>(), back = new ArrayDeque<>();
        List<Integer> served = new ArrayList<>();
        for (int i = 0; i < kinds.length; i++) {
            if (kinds[i] == 'J') back.addLast(xs[i]);
            else if (kinds[i] == 'U') front.addLast(xs[i]);
            else served.add(front.isEmpty() ? -1 : front.pollFirst());
            if (front.size() > back.size() + 1) back.addFirst(front.pollLast());
            else if (front.size() < back.size()) {  // viz: event
                front.addLast(back.pollFirst());
            }
        }
        return served;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        char[] kinds = new char[q];
        int[] xs = new int[q];
        for (int i = 0; i < q; i++) {
            kinds[i] = in.next().charAt(0);
            if (kinds[i] != 'S') xs[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : serveTokens(kinds, xs)) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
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
