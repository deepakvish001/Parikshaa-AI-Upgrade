import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. A record with a compareTo lets Arrays.sort do the ranking.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n teams (solved, penalty, name) and append the names by solved (high first),
        // then penalty (low first), then name
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
