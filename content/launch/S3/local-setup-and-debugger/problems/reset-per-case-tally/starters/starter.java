import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Cleaning 10^6 counters per case is too slow: what else?
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read t; for each case read n and the n votes; append the winner and its votes
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
