import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Arrays.sort on an Integer[] with a comparator is stable.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n players (name, team, rating) and append the names: teams in order of first
        // appearance, ratings high first inside a team, input order for equal ratings
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
