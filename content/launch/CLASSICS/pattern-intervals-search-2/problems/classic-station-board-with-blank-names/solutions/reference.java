import java.io.*;
import java.util.*;

public class Main {
    static int[] findStations(String[] board, String[] names) {
        int n = board.length;
        int[] named = new int[n + 1];
        named[n] = n;
        for (int i = n - 1; i >= 0; i--) named[i] = board[i].isEmpty() ? named[i + 1] : i;
        int[] answer = new int[names.length];
        for (int k = 0; k < names.length; k++) {
            int low = 0, high = n - 1, where = -1;
            while (low <= high) {
                int mid = (low + high) / 2;
                int line = named[mid];
                if (line > high) {
                    high = mid - 1;  // viz: blank
                } else if (board[line].equals(names[k])) {
                    where = line;
                    break;
                } else if (board[line].compareTo(names[k]) < 0) {
                    low = line + 1;  // viz: below
                } else {
                    high = mid - 1;  // viz: above
                }
            }
            answer[k] = where;  // viz: done
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String[] board = new String[n];
        String[] names = new String[q];
        for (int i = 0; i < n; i++) {
            String word = in.next();
            board[i] = word.equals("-") ? "" : word;
        }
        for (int i = 0; i < q; i++) names[i] = in.next();
        int[] answer = findStations(board, names);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) out.append(i > 0 ? " " : "").append(answer[i]);
        System.out.println(out);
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
