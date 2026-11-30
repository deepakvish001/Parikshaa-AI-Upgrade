import java.io.*;
import java.util.*;

public class Main {
    // Wrong: adds 1 for the group itself at every split, so it counts every call
    // (every group in the tree), 2 * leaves - 1, instead of only the leaves.
    static int countLeaves(int n) {
        if (n <= 1) return 1;
        return 1 + countLeaves(n / 2) + countLeaves(n / 3);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int n = Integer.parseInt(br.readLine().trim());
            out.append(countLeaves(n)).append('\n');
        }
        System.out.print(out);
    }
}
