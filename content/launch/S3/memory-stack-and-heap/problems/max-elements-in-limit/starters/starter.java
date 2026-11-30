import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. The largest answer is 4096 * 2^20, so pick the type first.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read t questions, print how many values fit for each, appending to out
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
