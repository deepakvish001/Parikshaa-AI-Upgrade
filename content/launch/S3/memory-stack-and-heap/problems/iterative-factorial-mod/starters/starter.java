import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Build all factorials once, in a loop, before answering.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read t values of n, print n! mod 10^9 + 7 for each, appending to out
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
