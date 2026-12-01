import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. What do you sort: the balances, or something else?
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n balances; append the account numbers from the lowest balance to the highest,
        // equal balances by the smaller account number
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.println(out);
    }
}
