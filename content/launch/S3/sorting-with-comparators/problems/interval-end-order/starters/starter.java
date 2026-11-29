import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Arrays.sort with a comparator lambda does the ordering.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n windows (l, r) and append the window numbers by end (small first), then by
        // start (large first), then by number
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
