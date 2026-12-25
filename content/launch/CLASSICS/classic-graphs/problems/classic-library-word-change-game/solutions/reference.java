import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest one-letter moves from start to goal, or -1.
    static int minChanges(String start, String goal, String[] words) {
        Set<String> unused = new HashSet<>(Arrays.asList(words));
        if (!unused.contains(goal)) return -1;
        unused.remove(start);
        List<String> level = new ArrayList<>();
        level.add(start);
        int moves = 0;
        while (!level.isEmpty()) {
            moves++;
            List<String> after = new ArrayList<>();
            for (String word : level) {
                char[] other = word.toCharArray();
                for (int i = 0; i < other.length; i++) {
                    for (char letter = 'a'; letter <= 'z'; letter++) {
                        other[i] = letter;
                        String made = new String(other);
                        if (unused.contains(made)) {
                            if (made.equals(goal)) return moves;  // viz: found
                            unused.remove(made);
                            after.add(made);  // viz: queue
                        }
                    }
                    other[i] = word.charAt(i);
                }
            }
            level = after;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String start = in.next(), goal = in.next();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        System.out.println(minChanges(start, goal, words));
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
