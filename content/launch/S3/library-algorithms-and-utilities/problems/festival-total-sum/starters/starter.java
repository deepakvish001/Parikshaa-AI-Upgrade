import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. The total does not fit in int.
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read n and the amounts; append the total, then the largest amount and its first position
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
