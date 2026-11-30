import java.io.*;
import java.util.*;

public class Main {
    // One entry of the result sheet. A record has no built-in order, so beats() spells out both rules:
    // the higher score wins, and on equal scores the name that is smaller in dictionary order wins.
    record Entry(String name, int score) {
        boolean beats(Entry other) {
            if (score != other.score) return score > other.score;
            return name.compareTo(other.name) < 0;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        Entry best = new Entry(st.nextToken(), Integer.parseInt(st.nextToken()));   // viz: first
        for (int i = 1; i < n; i++) {
            st = new StringTokenizer(br.readLine());
            Entry e = new Entry(st.nextToken(), Integer.parseInt(st.nextToken()));  // viz: read
            if (e.beats(best)) {
                best = e;                                                           // viz: take
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(best.name()).append(' ').append(best.score()).append('\n');      // viz: answer
        System.out.print(out);
    }
}
