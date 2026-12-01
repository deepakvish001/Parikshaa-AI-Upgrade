import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the count in an int. With 70000 students the count can reach about
    // 2.4 * 10^9, which passes 2147483647 and wraps around to a negative number.
    static int countPairs(int[] s, int[] tmp, int lo, int hi) {
        if (hi - lo <= 1) return 0;
        int mid = (lo + hi) / 2;
        int total = countPairs(s, tmp, lo, mid) + countPairs(s, tmp, mid, hi);
        int i = lo, j = mid, k = lo;
        while (i < mid && j < hi) {
            if (s[i] < s[j]) tmp[k++] = s[i++];
            else {
                total += i - lo;
                tmp[k++] = s[j++];
            }
        }
        while (i < mid) tmp[k++] = s[i++];
        while (j < hi) {
            total += mid - lo;
            tmp[k++] = s[j++];
        }
        System.arraycopy(tmp, lo, s, lo, hi - lo);
        return total;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        int[][] marks = new int[n][2];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            marks[i][0] = (int) in.nval;
            in.nextToken();
            marks[i][1] = (int) in.nval;
        }
        Arrays.sort(marks, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(b[1], a[1]));
        int[] s = new int[n], tmp = new int[n];
        for (int i = 0; i < n; i++) s[i] = marks[i][1];
        System.out.println(countPairs(s, tmp, 0, n));
    }
}
