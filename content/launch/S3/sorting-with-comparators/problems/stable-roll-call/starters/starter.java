import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Arrays.sort on an array of objects is stable;
    // compare only the class, with Integer.compare.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n and the n (name, class) pairs; append "name class" lines, grouped by class, to out
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
