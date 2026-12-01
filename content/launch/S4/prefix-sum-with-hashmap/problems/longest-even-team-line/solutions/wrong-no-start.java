import java.io.*;
import java.util.*;

// Mistake: the map starts empty instead of holding balance 0 at index -1. An even group that
// starts at the first student has no earlier equal balance, so it is never found.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        HashMap<Integer, Integer> first = new HashMap<>();
        int bal = 0, best = 0, start = 0;
        for (int i = 0; i < n; i++) {
            bal += s.charAt(i) == 'B' ? 1 : -1;
            Integer j = first.get(bal);
            if (j != null) {
                if (i - j > best) {
                    best = i - j;
                    start = j + 2;
                }
            } else {
                first.put(bal, i);
            }
        }
        System.out.println(best + " " + start);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
