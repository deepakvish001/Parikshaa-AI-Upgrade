import java.io.*;
import java.util.*;

public class Main {
    // Mistake: cuts the lines only at spaces, so punctuation stays glued to the words:
    // "bus," and "bus-stop!" are not counted as the word bus.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int m = Integer.parseInt(br.readLine().trim());
        HashMap<String, Integer> count = new HashMap<>();
        for (int k = 0; k < m; k++) {
            String line = br.readLine();
            if (line == null) line = "";
            for (String w : line.toLowerCase().split(" ")) {
                if (!w.isEmpty() && w.chars().anyMatch(Character::isLetter)) count.merge(w, 1, Integer::sum);
            }
        }
        String best = "";
        int bestCount = 0;
        for (Map.Entry<String, Integer> e : count.entrySet()) {
            int c = e.getValue();
            if (c > bestCount || (c == bestCount && e.getKey().compareTo(best) < 0)) {
                best = e.getKey();
                bestCount = c;
            }
        }
        System.out.print(best + " " + bestCount + "\n" + count.size() + "\n");
    }
}
