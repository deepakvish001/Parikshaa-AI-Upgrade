import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: the names are compared with ==. Every token read from the input is a new String
    // object, so 2 names with the same letters are still 2 different objects, and == is
    // false for every rank. The points are int, where == is correct.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        String[] nameA = new String[n], nameB = new String[n];
        int[] ptsA = new int[n], ptsB = new int[n];
        for (int i = 0; i < n; i++) { nameA[i] = next(); ptsA[i] = Integer.parseInt(next()); }
        for (int i = 0; i < n; i++) { nameB[i] = next(); ptsB[i] = Integer.parseInt(next()); }
        int sameName = 0, samePoints = 0, sameBoth = 0;
        for (int i = 0; i < n; i++) {
            boolean nameEq = nameA[i] == nameB[i];
            boolean ptsEq = ptsA[i] == ptsB[i];
            if (nameEq) sameName++;
            if (ptsEq) samePoints++;
            if (nameEq && ptsEq) sameBoth++;
        }
        System.out.println(sameName + " " + samePoints + " " + sameBoth);
    }
}
