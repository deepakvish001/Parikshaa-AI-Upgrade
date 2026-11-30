import java.io.*;

public class Main {
    // Bug: reads seen[T - x] without checking the range. T - x can be negative (T = 4, x = 9)
    // or above 10^6 (T = 2 * 10^6, x = 5), and then the array access throws.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int target = (int) in.nval;
        boolean[] seen = new boolean[1000001];
        boolean found = false;
        for (int i = 0; i < n; i++) {
            in.nextToken();
            int x = (int) in.nval;
            if (seen[target - x]) found = true;
            seen[x] = true;
        }
        System.out.print(found ? "YES\n" : "NO\n");
    }
}
