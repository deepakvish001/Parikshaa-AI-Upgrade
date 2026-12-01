import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts the letters and writes R...W...B (a two-pass counting sort). The string is
    // right, but there are no swaps to count, so it reports the number of positions whose letter
    // changed. That is not the number of swaps the one-pass algorithm makes.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        char[] s = br.readLine().trim().toCharArray();
        int r = 0, w = 0;
        for (char c : s) {
            if (c == 'R') r++;
            else if (c == 'W') w++;
        }
        char[] t = new char[n];
        for (int i = 0; i < n; i++) t[i] = i < r ? 'R' : (i < r + w ? 'W' : 'B');
        int moved = 0;
        for (int i = 0; i < n; i++) if (s[i] != t[i]) moved++;
        System.out.print(new String(t) + "\n" + moved + "\n");
    }
}
