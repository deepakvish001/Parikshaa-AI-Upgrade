import java.io.*;
import java.util.*;

public class Main {
    // Wrong: each step buys the cheaper of "cheapest full price" and "cheapest card price",
    // using a card while cards are left. A card once used is never taken back, so a prop
    // that grabbed a card for a small saving keeps it when a later prop needs it more.
    static int mostProps(long[] full, long[] card, int k, long budget) {
        int n = full.length;
        boolean[] bought = new boolean[n];
        PriorityQueue<long[]> byFull = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        PriorityQueue<long[]> byCard = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        for (int i = 0; i < n; i++) {
            byFull.add(new long[] {full[i], i});
            byCard.add(new long[] {card[i], i});
        }
        int cardsLeft = k;
        int count = 0;
        while (true) {
            while (!byFull.isEmpty() && bought[(int) byFull.peek()[1]]) byFull.poll();
            while (!byCard.isEmpty() && bought[(int) byCard.peek()[1]]) byCard.poll();
            if (byFull.isEmpty()) break;
            long fullCost = byFull.peek()[0];
            boolean cardOk = cardsLeft > 0;
            long cardCost = cardOk ? byCard.peek()[0] : 0;
            if (cardOk && cardCost < fullCost) {
                if (cardCost > budget) break;
                budget -= cardCost;
                int i = (int) byCard.poll()[1];
                cardsLeft--;
                bought[i] = true;
            } else {
                if (fullCost > budget) break;
                budget -= fullCost;
                int i = (int) byFull.poll()[1];
                bought[i] = true;
            }
            count++;
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            long m = in.nextLong();
            long[] full = new long[n], card = new long[n];
            for (int j = 0; j < n; j++) {
                full[j] = in.nextLong();
                card[j] = in.nextLong();
            }
            out.append(mostProps(full, card, k, m)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
