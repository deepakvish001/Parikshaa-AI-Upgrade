import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Collections.max gives a value: how do you get its last day?
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read n, q, the n profits and the q questions "l r"; append 2 days per question
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
