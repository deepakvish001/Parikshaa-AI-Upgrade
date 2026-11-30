import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. A class Account with a private balance, deposit() and withdraw()
    // keeps the overdraft rule in one place. Balances can pass 2^31.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n and q, then q operations "dep i x" or "wd i x";
        // append every final balance on one line, then the number of rejected withdrawals
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
