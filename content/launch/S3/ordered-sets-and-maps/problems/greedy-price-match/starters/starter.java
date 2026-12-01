import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Java has no multiset: what can count the copies of a value?
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read n, m, the n card values and the m budgets; append 1 line per customer
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
