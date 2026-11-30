import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. A TreeSet<Integer> keeps the prices sorted; see floor().
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read n, q, the prices and the budgets; append a price or NONE per budget to out
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
