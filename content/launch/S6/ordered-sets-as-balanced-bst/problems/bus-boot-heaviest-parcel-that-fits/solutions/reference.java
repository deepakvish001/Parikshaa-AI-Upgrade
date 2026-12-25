import java.io.*;
import java.util.*;

public class Main {
    // word[i], value[i] are one event. Return {parcels, room left} for every bus.
    static List<int[]> loadBuses(String[] word, int[] value) {
        TreeMap<Integer, Integer> waiting = new TreeMap<>();
        List<int[]> answers = new ArrayList<>();
        for (int i = 0; i < word.length; i++) {
            if (word[i].equals("parcel")) {
                waiting.merge(value[i], 1, Integer::sum);
                continue;
            }
            int room = value[i], taken = 0;
            while (true) {
                Integer heavy = waiting.floorKey(room);  // viz: pick
                if (heavy == null) break;
                if (waiting.merge(heavy, -1, Integer::sum) == 0) waiting.remove(heavy);
                room -= heavy;
                taken++;
            }
            answers.add(new int[] {taken, room});
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        String[] word = new String[q];
        int[] value = new int[q];
        for (int i = 0; i < q; i++) {
            word[i] = in.next();
            value[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int[] pair : loadBuses(word, value)) out.append(pair[0]).append(' ').append(pair[1]).append('\n');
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
