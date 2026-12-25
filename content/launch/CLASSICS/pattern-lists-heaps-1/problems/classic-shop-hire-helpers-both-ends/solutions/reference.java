import java.io.*;
import java.util.*;

public class Main {
    // Hire k people, each time the cheapest among the first c and the last c left. Return the total.
    static long hireCost(int[] cost, int k, int c) {
        // one number for each person: cost first, then place in the line
        java.util.PriorityQueue<Long> front = new java.util.PriorityQueue<>();
        java.util.PriorityQueue<Long> back = new java.util.PriorityQueue<>();
        int left = 0, right = cost.length - 1;
        long total = 0;
        for (int round = 0; round < k; round++) {
            while (front.size() < c && left <= right) {
                front.add(cost[left] * 1000000L + left);
                left++;
            }
            while (back.size() < c && left <= right) {
                back.add(cost[right] * 1000000L + right);
                right--;
            }
            if (!front.isEmpty() && (back.isEmpty() || front.peek() < back.peek())) {
                long price = front.poll() / 1000000L;
                total += price;  // viz: front
            } else {
                long price = back.poll() / 1000000L;
                total += price;  // viz: back
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int c = in.nextInt();
        int[] cost = new int[n];
        for (int i = 0; i < n; i++) cost[i] = in.nextInt();
        System.out.println(hireCost(cost, k, c));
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
