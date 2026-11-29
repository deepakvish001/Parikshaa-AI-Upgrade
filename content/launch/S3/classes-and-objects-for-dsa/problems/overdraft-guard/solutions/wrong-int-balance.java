import java.io.*;

public class Main {
    // Bug: the balance is an int. 3 deposits of 10^9 already pass 2147483647 and wrap to a negative number,
    // and then even the withdrawal check gives the wrong result.
    static class Account {
        private int balance = 0;
        void deposit(int x) { balance += x; }
        boolean withdraw(int x) {
            if (x > balance) return false;
            balance -= x;
            return true;
        }
        int getBalance() { return balance; }
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        Account[] accounts = new Account[n + 1];
        for (int i = 1; i <= n; i++) accounts[i] = new Account();
        int rejected = 0;
        for (int j = 0; j < q; j++) {
            in.nextToken();
            String op = in.sval;
            in.nextToken();
            int i = (int) in.nval;
            in.nextToken();
            int x = (int) in.nval;
            if (op.equals("dep")) accounts[i].deposit(x);
            else if (!accounts[i].withdraw(x)) rejected++;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            if (i > 1) out.append(' ');
            out.append(accounts[i].getBalance());
        }
        out.append('\n').append(rejected).append('\n');
        System.out.print(out);
    }
}
