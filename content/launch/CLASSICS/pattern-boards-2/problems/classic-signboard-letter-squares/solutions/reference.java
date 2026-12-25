import java.io.*;
import java.util.*;

public class Main {
    static void place(String[] sorted, int size, List<String> rows, List<List<String>> found) {
        int k = rows.size();
        if (k == size) {
            found.add(new ArrayList<>(rows));
            return;
        }
        StringBuilder built = new StringBuilder();
        for (String row : rows) built.append(row.charAt(k));
        String begin = built.toString();
        int low = 0, high = sorted.length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (sorted[mid].compareTo(begin) < 0) low = mid + 1;
            else high = mid;
        }
        for (int i = low; i < sorted.length && sorted[i].startsWith(begin); i++) {
            rows.add(sorted[i]);
            place(sorted, size, rows, found);  // viz: put
            rows.remove(rows.size() - 1);
        }
    }

    // Return every letter square as a list of rows, in dictionary order.
    static List<List<String>> wordSquares(String[] words) {
        String[] sorted = words.clone();
        Arrays.sort(sorted);
        List<List<String>> found = new ArrayList<>();
        place(sorted, sorted[0].length(), new ArrayList<>(), found);
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int size = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        List<List<String>> squares = wordSquares(words);
        StringBuilder out = new StringBuilder();
        out.append(squares.size()).append('\n');
        for (List<String> rows : squares) out.append(String.join(" ", rows)).append('\n');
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
