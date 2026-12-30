import java.io.*;
import java.util.*;

class Sharing {
    /** For each partition the name of its worker from now on. */
    static List<String> share(List<String> old, List<String> workers) {
        // TODO: a balanced list with the fewest moves
        return new ArrayList<>(old);
    }
}

// ---- The program around your function. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] sides = in.readLine().split(" \\| ");
            List<String> workers = Arrays.asList(sides[0].split(" "));
            List<String> old = new ArrayList<>();
            for (String w : sides[1].split(" ")) old.add(w.equals("-") ? null : w);
            List<String> shared = Sharing.share(new ArrayList<>(old), new ArrayList<>(workers));
            if (shared.size() != old.size() || !workers.containsAll(shared)) {
                out.append("not a sharing\n");
                continue;
            }
            int moves = 0;
            for (int p = 0; p < old.size(); p++) if (!shared.get(p).equals(old.get(p))) moves++;
            List<Integer> counts = new ArrayList<>();
            for (String w : workers) counts.add(Collections.frequency(shared, w));
            counts.sort(Comparator.reverseOrder());
            out.append("moves ").append(moves).append(" counts");
            for (int count : counts) out.append(" ").append(count);
            out.append("\n");
        }
        System.out.print(out);
    }
}
