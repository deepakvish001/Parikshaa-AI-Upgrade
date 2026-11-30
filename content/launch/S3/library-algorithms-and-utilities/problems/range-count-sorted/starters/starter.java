import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Arrays.binarySearch may land on any copy: what do you need instead?
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read n, q, the n amounts and the q queries "l r"; append 1 count per query
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
