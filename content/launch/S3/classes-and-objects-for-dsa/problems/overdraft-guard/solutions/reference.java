import java.io.*;

public class Main {
    // The balance is private: the only way to change it is deposit() or withdraw(),
    // and withdraw() refuses an overdraft. long, because 4 * 10^4 deposits of 10^9 reach 4 * 10^13.
    static class Account {
        private long balance = 0;

        void deposit(long x) { balance += x; }

        boolean withdraw(long x) {
            if (x > balance) return false;    // refuse, change nothing
            balance -= x;                     // x == balance is allowed and leaves 0
            return true;
        }

        long getBalance() { return balance; }
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        Account[] accounts = new Account[n + 1];
        for (int i = 1; i <= n; i++) accounts[i] = new Account();   // one new object per account
        long rejected = 0;
        for (int j = 0; j < q; j++) {
            in.nextToken();
            String op = in.sval;
            in.nextToken();
            int i = (int) in.nval;
            in.nextToken();
            long x = (long) in.nval;          // x is at most 10^9, exact in a double
            Account a = accounts[i];          // a copy of the reference: a and accounts[i] are one object
            if (op.equals("dep")) {
                a.deposit(x);
                long bal = a.getBalance();          // viz: dep
            } else if (a.withdraw(x)) {
                long bal = a.getBalance();          // viz: paid
            } else {
                rejected++;                         // viz: reject
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            if (i > 1) out.append(' ');
            out.append(accounts[i].getBalance());
        }
        out.append('\n').append(rejected).append('\n');   // viz: answer
        System.out.print(out);
    }
}
