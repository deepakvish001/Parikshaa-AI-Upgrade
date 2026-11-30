import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. The values need a long; compare with Integer.compare and Long.compare.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n numbers and append them by digit sum (small first), then by value (small first)
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
