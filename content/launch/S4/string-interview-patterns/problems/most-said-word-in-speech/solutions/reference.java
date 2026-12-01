import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = Integer.parseInt(in.nextLine().trim());
        HashMap<String, Integer> count = new HashMap<>();
        StringBuilder w = new StringBuilder();
        for (int k = 0; k < m; k++) {
            String line = in.nextLine() + " ";   // a space at the end closes the last word of the line
            for (int i = 0; i < line.length(); i++) {
                char ch = line.charAt(i);
                if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
                    w.append(Character.toLowerCase(ch));
                } else if (w.length() > 0) {
                    count.merge(w.toString(), 1, Integer::sum);  // viz: word
                    w.setLength(0);
                }
            }
        }
        String best = "";
        int bestCount = 0;
        for (Map.Entry<String, Integer> e : count.entrySet()) {
            int c = e.getValue();
            if (c > bestCount || (c == bestCount && e.getKey().compareTo(best) < 0)) {
                best = e.getKey();  // viz: best
                bestCount = c;
            }
        }
        System.out.print(best + " " + bestCount + "\n" + count.size() + "\n");
    }
}

// Reads input fast. Here you only call in.nextLine(), which returns one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

    String nextLine() throws IOException {
        String line = br.readLine();
        return line == null ? "" : line;
    }
}
