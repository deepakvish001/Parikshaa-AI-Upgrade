import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. A TreeSet<Integer> of free seats: ceiling finds, remove takes.
    static void solve(StreamTokenizer in, StringBuilder out) throws IOException {
        // TODO: read n, q and the wanted seats; append a seat or NONE per request to out
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
