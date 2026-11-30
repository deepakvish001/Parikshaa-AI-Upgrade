import java.io.*;

public class Main {
    static final int MAX_V = 1000000;

    // seen[v] is true once v has appeared to the left of the current position.
    static boolean hasPair(int[] a, int target) {
        boolean[] seen = new boolean[MAX_V + 1];
        for (int x : a) {
            int need = target - x;                    // viz: need
            if (need >= 0 && need <= MAX_V && seen[need]) {
                return true;                          // viz: found
            }
            seen[x] = true;                           // viz: mark
        }
        return false;                                 // viz: none
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int target = (int) in.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (int) in.nval;
        }
        System.out.print(hasPair(a, target) ? "YES\n" : "NO\n");
    }
}
