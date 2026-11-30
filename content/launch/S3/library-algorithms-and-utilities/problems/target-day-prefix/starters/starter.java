import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. How big can the running total get, and which Java type holds it?
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read n, q, the n amounts and the q targets; append 1 line per target
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
