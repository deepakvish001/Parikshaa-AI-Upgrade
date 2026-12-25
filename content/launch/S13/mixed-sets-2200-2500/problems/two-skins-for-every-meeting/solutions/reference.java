import java.io.*;
import java.util.*;

public class Main {
    // Fills book and returns the number of even splits, or returns -1.
    static int splitSkins(int n, int[] s, char[][] book) {
        List<Integer> order = new ArrayList<>();
        for (int i = 0; i < n; i++) order.add(i);
        order.sort((a, b) -> s[a] - s[b]);
        int run = 0;
        for (int k = 1; k <= n; k++) {
            run += s[order.get(k - 1)];
            if (run < k * (k - 1)) return -1;
        }
        if (run != n * (n - 1)) return -1;
        int[] wins = new int[n];
        for (int i = 0; i < n; i++) wins[i] = s[i] / 2;
        List<Integer> odd = new ArrayList<>();
        for (int i : order) if (s[i] % 2 == 1) odd.add(i);
        for (int t = 1; t < odd.size(); t += 2) wins[odd.get(t)]++;
        for (char[] row : book) Arrays.fill(row, '0');
        List<Integer> left = order;
        while (!left.isEmpty()) {
            left.sort((a, b) -> wins[a] - wins[b]);
            int p = left.remove(left.size() - 1);  // viz: seat
            book[p][p] = '.';
            for (int k = 0; k < left.size(); k++) {
                int q = left.get(k);
                if (k < wins[p]) {
                    book[p][q] = '2';
                } else {
                    book[q][p] = '2';
                    wins[q]--;
                }
            }
        }
        for (int t = 1; t < odd.size(); t += 2) {
            int low = odd.get(t - 1), high = odd.get(t);
            if (book[low][high] == '2') {
                for (int z = 0; z < n; z++) {
                    if (book[high][z] == '2' && book[z][low] == '2') {
                        book[high][z] = '0';
                        book[z][high] = '2';
                        book[z][low] = '0';
                        book[low][z] = '2';
                        break;
                    }
                }
            }
            book[low][high] = '1';
            book[high][low] = '1';
        }
        return odd.size() / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        char[][] book = new char[n][n];
        int even = splitSkins(n, s, book);
        StringBuilder out = new StringBuilder().append(even).append('\n');
        if (even >= 0) for (char[] row : book) out.append(row).append('\n');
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
