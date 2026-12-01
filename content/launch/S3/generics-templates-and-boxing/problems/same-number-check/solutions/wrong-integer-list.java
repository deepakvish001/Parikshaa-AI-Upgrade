import java.io.*;
import java.util.*;

public class Main {
    // Bug: the values are kept in ArrayList<Integer>, so each int is boxed into an Integer.
    // == on two Integer objects compares references. Java reuses one object for each value
    // in -128..127, so small equal values print YES, but 128 128 prints NO.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        List<Integer> notebook = new ArrayList<>();
        List<Integer> app = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            in.nextToken();
            notebook.add((int) in.nval);
            in.nextToken();
            app.add((int) in.nval);
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            out.append(notebook.get(i) == app.get(i) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
