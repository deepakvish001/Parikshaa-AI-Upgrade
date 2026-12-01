import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Java has no nextPermutation: write the 4 steps yourself.
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read n, d and the n prices; append the number of good rows, then the first
        // good row in dictionary order or NONE
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
