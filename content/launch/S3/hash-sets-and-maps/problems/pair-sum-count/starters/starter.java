import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. The answer can pass 2^31: use long. HashMap<Long, Integer>
    // with getOrDefault to read and merge to store.
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read n, K and the n entries; append the number of pairs to out
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
