import java.io.*;
import java.util.*;

public class Main {
    // WRONG: deals "round by round, p cards per round" and only counts full rounds, so the
    // last n mod p cards are never dealt.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), p = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int[] cards = new int[n];
        for (int i = 0; i < n; i++) cards[i] = Integer.parseInt(st.nextToken());
        List<List<Integer>> hands = new ArrayList<>();
        for (int k = 0; k < p; k++) hands.add(new ArrayList<>());
        int rounds = n / p, turn = 0, i = 0;
        for (int r = 0; r < rounds; r++) {
            for (int j = 0; j < p; j++) {
                int c = cards[i++];
                hands.get(turn).add(c);
                turn = (turn + (c == 0 ? 2 : 1)) % p;
            }
        }
        StringBuilder out = new StringBuilder();
        for (List<Integer> hand : hands) {
            out.append(hand.size());
            for (int c : hand) out.append(' ').append(c);
            out.append('\n');
        }
        System.out.print(out);
    }
}
