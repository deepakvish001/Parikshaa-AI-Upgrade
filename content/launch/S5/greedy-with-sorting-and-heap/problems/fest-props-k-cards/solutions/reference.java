import java.io.*;
import java.util.*;

public class Main {
    // Prop i costs full[i], or card[i] with one of the k discount cards (one card per prop).
    // Buy as many different props as possible within the budget.
    // Each step buys the cheapest NEXT prop, choosing between:
    //   A) the cheapest prop not yet bought, at full price;
    //   B) the prop with the cheapest card price, plus the cost of freeing a card:
    //      0 while a card is still unused, else (full - card) of a prop that holds a card,
    //      which then pays full price instead (the regret).
    static int mostProps(long[] full, long[] card, int k, long budget) {
        int n = full.length;
        boolean[] bought = new boolean[n];
        PriorityQueue<long[]> byFull = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        PriorityQueue<long[]> byCard = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        for (int i = 0; i < n; i++) {
            byFull.add(new long[] {full[i], i});
            byCard.add(new long[] {card[i], i});
        }
        PriorityQueue<Long> freeCard = new PriorityQueue<>();  // cost of getting a card
        for (int j = 0; j < k; j++) freeCard.add(0L);
        int count = 0;
        while (true) {
            while (!byFull.isEmpty() && bought[(int) byFull.peek()[1]]) byFull.poll();
            while (!byCard.isEmpty() && bought[(int) byCard.peek()[1]]) byCard.poll();
            if (byFull.isEmpty()) break;
            long fullCost = byFull.peek()[0];
            boolean cardOk = !freeCard.isEmpty();
            long cardCost = cardOk ? byCard.peek()[0] + freeCard.peek() : 0;
            if (cardOk && cardCost < fullCost) {
                if (cardCost > budget) break;
                budget -= cardCost;
                int i = (int) byCard.poll()[1];
                long swap = freeCard.poll();
                freeCard.add(full[i] - card[i]);  // viz: card
                bought[i] = true;
            } else {
                if (fullCost > budget) break;
                budget -= fullCost;
                int i = (int) byFull.poll()[1];
                bought[i] = true;  // viz: full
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
