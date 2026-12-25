import java.io.*;
import java.util.*;

public class Main {
    static class FanRaffle {
        private final ArrayList<int[]> row = new ArrayList<>();  // owner, depth
        private final HashMap<Integer, ArrayList<Integer>> places = new HashMap<>();

        FanRaffle() {}

        int buy(int fan) {
            ArrayList<Integer> mine = places.computeIfAbsent(fan, f -> new ArrayList<>());
            row.add(new int[] {fan, mine.size()});
            mine.add(row.size() - 1);
            return mine.size();  // viz: buy
        }

        int refund(int fan) {
            ArrayList<Integer> mine = places.get(fan);
            if (mine == null || mine.isEmpty()) return 0;
            int p = mine.remove(mine.size() - 1);
            int[] end = row.remove(row.size() - 1);
            if (p < row.size()) {
                row.set(p, end);
                places.get(end[0]).set(end[1], p);
            }
            return 1;  // viz: refund
        }

        int draw(int r) {
            return row.isEmpty() ? -1 : row.get(r % row.size())[0];  // viz: draw
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        FanRaffle raffle = new FanRaffle();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String kind = in.next();
            int x = in.nextInt();
            int answer = kind.equals("B") ? raffle.buy(x) : kind.equals("F") ? raffle.refund(x) : raffle.draw(x);
            out.append(answer).append('\n');
        }
        System.out.print(out);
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
