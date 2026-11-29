import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the base case returns "()" instead of the empty string, so every
    // answer has one pair too many: depth 0 prints () and depth 2 prints ((())).
    static String brackets(int d) {
        if (d == 0) return "()";
        return "(" + brackets(d - 1) + ")";
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int d = Integer.parseInt(br.readLine().trim());
            out.append(brackets(d)).append('\n');
        }
        System.out.print(out);
    }
}
