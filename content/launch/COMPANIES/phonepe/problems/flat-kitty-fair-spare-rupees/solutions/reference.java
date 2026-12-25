import java.io.*;
import java.util.*;

public class Main {
    static class Kitty {
        HashMap<String, Integer> index = new HashMap<>();
        ArrayList<String> names = new ArrayList<>();
        long[] balance = new long[100];
        int[] carried = new int[100];
        ArrayList<int[]> who = new ArrayList<>();
        ArrayList<long[]> share = new ArrayList<>();
        ArrayList<long[]> head = new ArrayList<>();

        String add(String name) {
            if (index.containsKey(name)) return "ERROR exists";
            index.put(name, names.size());
            names.add(name);
            return "OK";
        }

        String bill(String payer, long amount, String[] people) {
            if (!index.containsKey(payer)) return "ERROR unknown";
            int k = people.length;
            int[] w = new int[k];
            for (int i = 0; i < k; i++) {
                if (!index.containsKey(people[i])) return "ERROR unknown";
                w[i] = index.get(people[i]);
            }
            for (int i = 0; i < k; i++)
                for (int j = 0; j < i; j++)
                    if (w[i] == w[j]) return "ERROR repeat";
            long[] s = new long[k];
            int[] extra = new int[k];
            for (int i = 0; i < k; i++) {
                int rank = 0;
                for (int j = 0; j < k; j++)
                    if (carried[w[j]] < carried[w[i]] || (carried[w[j]] == carried[w[i]] && w[j] < w[i])) rank++;
                extra[i] = rank < amount % k ? 1 : 0;
            }
            int p = index.get(payer);
            balance[p] += amount;
            StringBuilder line = new StringBuilder("BILL " + (who.size() + 1));
            for (int i = 0; i < k; i++) {
                s[i] = amount / k + extra[i];
                balance[w[i]] -= s[i];  // viz: share
                line.append(' ').append(s[i]);
            }
            for (int i = 0; i < k; i++) carried[w[i]] += extra[i];
            int[] saved = Arrays.copyOf(w, 2 * k);
            System.arraycopy(extra, 0, saved, k, k);
            who.add(saved);
            share.add(s);
            head.add(new long[] {p, amount, 1});
            return line.toString();
        }

        String cancel(int id) {
            if (id > head.size() || head.get(id - 1)[2] == 0) return "ERROR no_bill";
            long[] h = head.get(id - 1), s = share.get(id - 1);
            int[] w = who.get(id - 1);
            h[2] = 0;
            balance[(int) h[0]] -= h[1];
            for (int i = 0; i < s.length; i++) {
                balance[w[i]] += s[i];
                carried[w[i]] -= w[s.length + i];
            }
            return "OK";
        }

        String pay(String a, String b, long x) {
            if (!index.containsKey(a) || !index.containsKey(b)) return "ERROR unknown";
            int i = index.get(a), j = index.get(b);
            if (i == j || -balance[i] < x || balance[j] < x) return "ERROR not_allowed";
            balance[i] += x;
            balance[j] -= x;
            return "OK";
        }

        String balanceOf(String name) {
            if (!index.containsKey(name)) return "ERROR unknown";
            return Long.toString(balance[index.get(name)]);
        }

        String top() {
            long worst = 0;
            int w = -1;
            for (int i = 0; i < names.size(); i++)
                if (balance[i] < worst) {
                    worst = balance[i];
                    w = i;
                }
            return w < 0 ? "NONE" : names.get(w) + " " + (-worst);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Kitty kitty = new Kitty();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String command = in.next();
            if (command.equals("ADD")) {
                out.append(kitty.add(in.next()));
            } else if (command.equals("BILL")) {
                String payer = in.next();
                long amount = in.nextLong();
                String[] people = new String[in.nextInt()];
                for (int i = 0; i < people.length; i++) people[i] = in.next();
                out.append(kitty.bill(payer, amount, people));
            } else if (command.equals("CANCEL")) {
                out.append(kitty.cancel(in.nextInt()));
            } else if (command.equals("PAY")) {
                String a = in.next(), b = in.next();
                out.append(kitty.pay(a, b, in.nextLong()));
            } else if (command.equals("BALANCE")) {
                out.append(kitty.balanceOf(in.next()));
            } else {
                out.append(kitty.top());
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
