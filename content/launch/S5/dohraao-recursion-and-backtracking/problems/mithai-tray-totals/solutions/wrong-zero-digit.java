import java.io.*;
import java.util.*;

public class Main {
    static int r, c;
    static int[] rowNeed, colNeed, rowSum, colSum;

    // Wrong: lets a slot hold 0 pieces (the range starts at 0, and the rest of a row
    // is assumed to need at least 0). Every slot must hold 1 to 9 pieces, so trays
    // with an empty slot are counted wrongly.
    static int fill(int cell) {
        if (cell == r * c) return 1;
        int i = cell / c, j = cell % c;
        int kr = c - 1 - j, kc = r - 1 - i;
        int lo = Math.max(0, Math.max(rowNeed[i] - rowSum[i] - 9 * kr, colNeed[j] - colSum[j] - 9 * kc));
        int hi = Math.min(9, Math.min(rowNeed[i] - rowSum[i], colNeed[j] - colSum[j]));
        int total = 0;
        for (int d = lo; d <= hi; d++) {
            rowSum[i] += d;
            colSum[j] += d;
            total += fill(cell + 1);
            rowSum[i] -= d;
            colSum[j] -= d;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        r = Integer.parseInt(st.nextToken());
        c = Integer.parseInt(st.nextToken());
        rowNeed = new int[r];
        colNeed = new int[c];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < r; i++) rowNeed[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        for (int j = 0; j < c; j++) colNeed[j] = Integer.parseInt(st.nextToken());
        rowSum = new int[r];
        colSum = new int[c];
        System.out.println(fill(0));
    }
}
