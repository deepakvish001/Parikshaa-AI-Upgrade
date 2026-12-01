import java.io.*;
import java.util.*;

// Mistake: compares lengths with <= instead of <, so a later window of the same length
// replaces the earlier one. On a tie it prints the rightmost window, not the leftmost.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine() + " " + br.readLine());
        String t = st.nextToken(), p = st.nextToken();
        int n = t.length();
        int[] need = new int[128];
        for (int i = 0; i < p.length(); i++) need[p.charAt(i)]++;
        int missing = p.length(), bestLen = n + 1, bestL = 0, l = 0;
        for (int r = 0; r < n; r++) {
            int x = t.charAt(r);
            if (need[x] > 0) missing--;
            need[x]--;
            while (missing == 0) {
                if (r - l + 1 <= bestLen) {
                    bestLen = r - l + 1;
                    bestL = l;
                }
                int y = t.charAt(l);
                need[y]++;
                if (need[y] > 0) missing++;
                l++;
            }
        }
        System.out.println(bestLen > n ? "NONE" : t.substring(bestL, bestL + bestLen));
    }
}
