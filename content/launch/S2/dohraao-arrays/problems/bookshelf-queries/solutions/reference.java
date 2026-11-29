import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int s = in.nextInt();
        int q = in.nextInt();
        // One growing list per shelf. Shelf i lives in shelves.get(i); box 0 is never used.
        ArrayList<ArrayList<Long>> shelves = new ArrayList<>();
        for (int k = 0; k <= s; k++) shelves.add(new ArrayList<>());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            String kind = in.next();
            int i = in.nextInt();
            ArrayList<Long> shelf = shelves.get(i);
            if (kind.equals("add")) {
                long x = in.nextLong();
                shelf.add(x);  // viz: add
            } else if (kind.equals("take")) {
                if (!shelf.isEmpty()) {
                    out.append(shelf.remove(shelf.size() - 1)).append('\n');  // viz: take
                } else {
                    out.append("EMPTY\n");  // viz: empty
                }
            } else {
                out.append(shelf.size()).append('\n');  // viz: count
            }
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
