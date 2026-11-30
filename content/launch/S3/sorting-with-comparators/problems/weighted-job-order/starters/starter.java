import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. A comparator on 2 jobs decides the order.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n jobs (t, w), choose the order with the smallest sum of w * finish time and
        // append that sum modulo 1000000007
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
