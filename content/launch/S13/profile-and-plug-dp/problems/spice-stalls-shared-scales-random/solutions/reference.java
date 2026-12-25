import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static final char NEVER = 9;
    static int grow;

    // cost[S] = how many pairs we lose if all border places of the set S must hold a trader who stays free.
    // Returns the list after place (row, j); grow is how much the best number of pairs grows (0 or 1).
    static String nextList(String cost, int j, boolean taken) {
        int here = 1 << j, left = here >> 1, total = cost.length();
        int[] fresh = new int[total];
        for (int S = 0; S < total; S++) {
            if ((S & here) != 0) {
                fresh[S] = taken ? cost.charAt(S ^ here) : NEVER;
                continue;
            }
            fresh[S] = cost.charAt(S);
            if (taken) {
                int above = cost.charAt(S | here);
                if (above < NEVER) fresh[S] = Math.min(fresh[S], above - 1);  // a pair with the trader above
                if (left > 0 && (S & left) == 0 && cost.charAt(S | left) < NEVER)
                    fresh[S] = Math.min(fresh[S], cost.charAt(S | left) - 1);  // a pair with the trader to the left
            }
        }
        grow = -fresh[0];
        char[] text = new char[total];
        for (int S = 0; S < total; S++) text[S] = (char) (fresh[S] < NEVER ? fresh[S] + grow : NEVER);
        return new String(text);
    }

    // Return the expected number of pairs modulo 998244353.
    static int expectedPairs(int r, int c, int[][] open) {
        // number all lists that can appear before column j, and write down their moves
        List<HashMap<String, Integer>> number = new ArrayList<>();
        List<List<String>> order = new ArrayList<>();
        List<List<int[]>> moves = new ArrayList<>();
        for (int j = 0; j < c; j++) {
            number.add(new HashMap<>());
            order.add(new ArrayList<>());
            moves.add(new ArrayList<>());
        }
        char[] text = new char[1 << c];
        Arrays.fill(text, NEVER);
        text[0] = 0;
        String first = new String(text);
        number.get(0).put(first, 0);
        order.get(0).add(first);
        boolean changed = true;
        while (changed) {
            changed = false;
            for (int j = 0; j < c; j++) {
                int after = (j + 1) % c;
                while (moves.get(j).size() < order.get(j).size()) {
                    changed = true;
                    String cost = order.get(j).get(moves.get(j).size());
                    int[] move = new int[3];  // the list if a trader comes, if not, and the growth if he comes
                    for (int k = 0; k < 2; k++) {
                        String fresh = nextList(cost, j, k == 0);
                        if (k == 0) move[2] = grow;
                        Integer id = number.get(after).get(fresh);
                        if (id == null) {
                            id = order.get(after).size();
                            number.get(after).put(fresh, id);
                            order.get(after).add(fresh);
                        }
                        move[k] = id;
                    }
                    moves.get(j).add(move);
                }
            }
        }

        long inverse = 1, base = 100, answer = 0;
        for (long e = MOD - 2; e > 0; e /= 2) {
            if (e % 2 == 1) inverse = inverse * base % MOD;
            base = base * base % MOD;
        }
        long[] chance = new long[order.get(0).size()];
        chance[0] = 1;
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                long yes = open[i][j] * inverse % MOD, no = (1 - yes + MOD) % MOD;
                long[] following = new long[order.get((j + 1) % c).size()];
                for (int s = 0; s < chance.length; s++) {
                    if (chance[s] == 0) continue;
                    int[] m = moves.get(j).get(s);
                    long x = chance[s] * yes % MOD;
                    following[m[0]] = (following[m[0]] + x) % MOD;
                    following[m[1]] = (following[m[1]] + chance[s] * no) % MOD;
                    if (m[2] > 0) answer = (answer + x) % MOD;
                }
                chance = following;  // viz: place
            }
        }
        return (int) answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        int[][] open = new int[r][c];
        for (int[] row : open)
            for (int j = 0; j < c; j++) row[j] = in.nextInt();
        System.out.println(expectedPairs(r, c, open));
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
