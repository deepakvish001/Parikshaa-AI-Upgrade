import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Java has no upper_bound, and Arrays.binarySearch returns any
    // copy of an equal key.
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read n, m, q, the 2 lists and the q budgets; append 1 count per budget
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
