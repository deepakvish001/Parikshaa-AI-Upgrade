import java.io.*;
import java.util.*;

public class Main {

    // a is indexed from 0. Fill spells[0..k-1] with days from 1 and return the total, or return -1
    // and leave spells empty if k spells do not fit.
    static long hireSpells(int n, int k, int lo, int hi, int[] a, List<int[]> spells) {
        // TODO: your code here
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
