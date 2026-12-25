import java.io.*;
import java.util.*;

public class Main {
    static class Ledger {
        long[] bal;
        int size = 1;
        int[] tree;
        ArrayList<long[]> sends = new ArrayList<>();
        ArrayList<int[]> log = new ArrayList<>();
        ArrayList<String> markNames = new ArrayList<>();
        ArrayList<Integer> markLengths = new ArrayList<>();
        HashMap<String, ArrayList<Integer>> named = new HashMap<>();

        Ledger(int n) {
            bal = new long[n + 1];
            while (size < n) size *= 2;
            tree = new int[2 * size];
            for (int i = 0; i < n; i++) tree[size + i] = i + 1;
            for (int node = size - 1; node > 0; node--) tree[node] = tree[2 * node];
        }

        void change(int a, long by) {
            bal[a] += by;  // viz: change
            for (int node = (size + a - 1) / 2; node > 0; node /= 2) {
                int left = tree[2 * node], right = tree[2 * node + 1];
                tree[node] = right != 0 && bal[right] > bal[left] ? right : left;
            }
        }

        int findMark(String name) {
            ArrayList<Integer> list = named.get(name);
            return list == null || list.isEmpty() ? -1 : list.get(list.size() - 1);
        }

        void cutMarks(int keep) {
            while (markNames.size() > keep) {
                int last = markNames.size() - 1;
                ArrayList<Integer> list = named.get(markNames.get(last));
                list.remove(list.size() - 1);
                markNames.remove(last);
                markLengths.remove(last);
            }
        }

        String cash(int a, long x) {
            change(a, x);
            return Long.toString(bal[a]);
        }

        String send(int a, int b, long x) {
            if (a == b) return "ERROR same_account";
            if (bal[a] < x) return "ERROR low_balance";
            change(a, -x);
            change(b, x);
            sends.add(new long[] {a, b, x, 1});
            log.add(new int[] {0, sends.size() - 1});
            return "OK " + sends.size();
        }

        String reverseTransfer(int id) {
            if (id > sends.size() || sends.get(id - 1)[3] == 0) return "ERROR no_transfer";
            long[] s = sends.get(id - 1);
            if (bal[(int) s[1]] < s[2]) return "ERROR low_balance";
            change((int) s[1], -s[2]);
            change((int) s[0], s[2]);
            s[3] = 0;
            log.add(new int[] {1, id - 1});
            return "OK";
        }

        String mark(String name) {
            named.computeIfAbsent(name, k -> new ArrayList<>()).add(markNames.size());
            markNames.add(name);
            markLengths.add(log.size());
            return "OK";
        }

        String back(String name) {
            int at = findMark(name);
            if (at < 0) return "ERROR no_mark";
            int length = markLengths.get(at), undone = 0;
            cutMarks(at + 1);
            while (log.size() > length) {
                int[] e = log.remove(log.size() - 1);
                long[] s = sends.get(e[1]);
                long x = e[0] == 0 ? s[2] : -s[2];
                change((int) s[1], -x);
                change((int) s[0], x);
                s[3] = e[0];
                undone++;
            }
            return "OK " + undone;
        }

        String drop(String name) {
            int at = findMark(name);
            if (at < 0) return "ERROR no_mark";
            cutMarks(at);
            return "OK";
        }

        String balance(int a) {
            return Long.toString(bal[a]);
        }

        String rich() {
            return tree[1] + " " + bal[tree[1]];
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        Ledger ledger = new Ledger(n);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String command = in.next();
            if (command.equals("CASH")) {
                int a = in.nextInt();
                out.append(ledger.cash(a, in.nextLong()));
            } else if (command.equals("SEND")) {
                int a = in.nextInt(), b = in.nextInt();
                out.append(ledger.send(a, b, in.nextLong()));
            } else if (command.equals("REVERSE")) {
                out.append(ledger.reverseTransfer(in.nextInt()));
            } else if (command.equals("MARK")) {
                out.append(ledger.mark(in.next()));
            } else if (command.equals("BACK")) {
                out.append(ledger.back(in.next()));
            } else if (command.equals("DROP")) {
                out.append(ledger.drop(in.next()));
            } else if (command.equals("BALANCE")) {
                out.append(ledger.balance(in.nextInt()));
            } else {
                out.append(ledger.rich());
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
