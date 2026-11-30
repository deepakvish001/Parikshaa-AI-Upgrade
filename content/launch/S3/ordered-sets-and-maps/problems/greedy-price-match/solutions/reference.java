import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int m = (int) in.nval;
        // Java has no multiset. TreeMap<Integer, Integer> maps a card value to how many cards
        // have it. floorKey(b) is the largest value <= b, or null when every card costs more.
        TreeMap<Integer, Integer> cards = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            in.nextToken();
            cards.merge((int) in.nval, 1, Integer::sum);
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < m; j++) {
            in.nextToken();
            int b = (int) in.nval;
            Integer v = cards.floorKey(b);
            if (v == null) {
                out.append("-1\n");                                            // viz: none
            } else {
                out.append(v).append('\n');                                    // viz: take
                int c = cards.get(v);
                if (c == 1) cards.remove(v);
                else cards.put(v, c - 1);
            }
        }
        System.out.print(out);
    }
}
