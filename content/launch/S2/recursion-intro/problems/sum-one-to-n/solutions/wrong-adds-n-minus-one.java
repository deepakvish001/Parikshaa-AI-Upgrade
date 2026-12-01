import java.io.*;
import java.util.*;

public class Main {
    // Wrong: adds n - 1 instead of n in the recursive case, so each frame
    // adds one too little and the answer is n smaller than it should be.
    static int sumTo(int n) {
        if (n == 0) return 0;
        return sumTo(n - 1) + n - 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int n = Integer.parseInt(br.readLine().trim());
            out.append(sumTo(n)).append('\n');
        }
        System.out.print(out);
    }
}
