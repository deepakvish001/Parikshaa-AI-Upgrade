import java.io.*;
import java.util.*;

public class Main {
    // from[i] to to[i] is one ticket. Return the n + 1 stops in order.
    static String[] planTrip(String[] from, String[] to) {
        HashMap<String, PriorityQueue<String>> ahead = new HashMap<>();
        for (int i = 0; i < from.length; i++) {
            ahead.computeIfAbsent(from[i], k -> new PriorityQueue<>()).add(to[i]);
        }
        ArrayList<String> stack = new ArrayList<>();
        String[] route = new String[from.length + 1];
        int place = from.length;
        stack.add("depot");
        while (!stack.isEmpty()) {
            PriorityQueue<String> ends = ahead.get(stack.get(stack.size() - 1));
            if (ends != null && !ends.isEmpty()) {
                stack.add(ends.poll());  // viz: ride
            } else {
                route[place--] = stack.remove(stack.size() - 1);  // viz: back
            }
        }
        return route;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] from = new String[n];
        String[] to = new String[n];
        for (int i = 0; i < n; i++) {
            from[i] = in.next();
            to[i] = in.next();
        }
        System.out.println(String.join(" ", planTrip(from, to)));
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
