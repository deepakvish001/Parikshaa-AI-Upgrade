import java.io.*;
import java.util.*;

public class Main {
    // Bug: uses (c - first) % 26 without adding 26. In Java the remainder keeps the sign, so "ba"
    // gets the offset -1 and "az" gets 25, although "az" shifted by 1 is "ba": 1 family is split.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<String, Integer> groups = new HashMap<>(2 * n + 1);
        for (int i = 0; i < n; i++) {
            String w = in.next();
            char[] key = new char[w.length()];
            for (int j = 0; j < key.length; j++) key[j] = (char) ('a' + (w.charAt(j) - w.charAt(0)) % 26);
            groups.merge(new String(key), 1, Integer::sum);
        }
        int largest = 0;
        for (int c : groups.values()) largest = Math.max(largest, c);
        System.out.println(groups.size() + " " + largest);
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
