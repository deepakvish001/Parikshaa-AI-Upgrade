import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Run it locally with java -ea Main, so that assert works.
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read n and the n times; append the largest gap and its first pair
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
