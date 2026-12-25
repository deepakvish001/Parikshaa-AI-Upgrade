import java.io.*;
import java.util.*;

public class Main {
    // kind[i] is '+', '-' or '?' and num[i] is its number. Return the answers to the '?' lines in order.
    static List<Integer> runRegister(int q, char[] kind, int[] num) {
        int top = 100000;
        int[] size = new int[top + 1];
        int[] have = new int[top + 1];
        List<Integer> found = new ArrayList<>();
        for (int i = 0; i < q; i++) {
            int x = num[i];
            if (kind[i] != '?') {
                int want = kind[i] == '+' ? 1 : 0;
                if (have[x] == want) continue;
                int step = want == 1 ? 1 : -1;
                int lo = 1, hi = top;
                while (true) {
                    int mid = (lo + hi) / 2;
                    size[mid] += step;
                    if (x == mid) break;
                    if (x < mid) hi = mid - 1;
                    else lo = mid + 1;
                }
                have[x] = want;  // viz: put
            } else {
                int k = x, answer = -1, lo = 1, hi = top;
                if (k <= size[(1 + top) / 2]) {
                    while (answer == -1) {
                        int mid = (lo + hi) / 2;
                        int left = lo < mid ? size[(lo + mid - 1) / 2] : 0;
                        if (k <= left) {
                            hi = mid - 1;
                        } else if (have[mid] == 1 && k == left + 1) {
                            answer = mid;
                        } else {
                            k -= left + have[mid];
                            lo = mid + 1;
                        }
                    }
                }
                found.add(answer);  // viz: ask
            }
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        char[] kind = new char[q];
        int[] num = new int[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.next().charAt(0);
            num[i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int answer : runRegister(q, kind, num)) text.append(answer).append('\n');
        System.out.print(text);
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
