import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        // The fixed shelf can only be the sorted copy: a non-decreasing order of the same prices is unique.
        int[] s = p.clone();  // a real copy: "int[] s = p;" would sort p itself
        Arrays.sort(s);  // viz: sorted
        ArrayList<Integer> wrong = new ArrayList<>();  // the 1-based places where the shelf and the copy differ
        for (int i = 0; i < n; i++) {
            if (p[i] != s[i]) wrong.add(i + 1);  // viz: look
        }
        // 1 swap changes exactly 2 places, so it can fix the shelf only if exactly 2 places are wrong.
        if (wrong.isEmpty()) {
            System.out.println("0 0");
        } else if (wrong.size() == 2) {
            System.out.println(wrong.get(0) + " " + wrong.get(1));  // viz: pair
        } else {
            System.out.println("-1");
        }
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
