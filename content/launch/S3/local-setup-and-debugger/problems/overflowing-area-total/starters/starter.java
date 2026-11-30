import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. A can be 10^18: a double from StreamTokenizer is not exact
    // there, so read the numbers yourself. Run locally with java -ea to turn asserts on.
    static void solve(BufferedReader in, StringBuilder out) throws IOException {
        // TODO: read n, q, the n fields and the q queries; append 1 answer per query
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
