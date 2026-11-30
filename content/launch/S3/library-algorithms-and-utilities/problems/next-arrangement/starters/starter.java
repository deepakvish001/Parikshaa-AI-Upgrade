import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Java has no next_permutation: you write it in O(n).
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read n and the n codes; append the next arrangement, and WRAPPED if it wrapped
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
