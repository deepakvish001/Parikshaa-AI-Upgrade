import java.io.*;
import java.util.*;

public class Main {
    static int[] serveBelt(int q, int[] kind, int[] model) {
        int[] belt = new int[q + 1], of = new int[q + 1], cut = new int[100001], live = new int[100001];
        int[] answer = new int[q + 1];
        int head = 0, tail = 0, made = 0, left = 0, size = 0;
        for (int i = 0; i < q; i++) {
            int k = kind[i], t = model[i];
            if (k == 1) {
                of[++made] = t;
                belt[tail++] = made;  // viz: put
                live[t]++;
                left++;
            } else if (k == 4) {
                left -= live[t];  // viz: recall
                live[t] = 0;
                cut[t] = made;
            } else {
                int taken = -1;
                while (tail > head && taken < 0) {
                    int part = k == 2 ? belt[head++] : belt[--tail];
                    if (part > cut[of[part]]) {
                        taken = part;
                        live[of[part]]--;
                        left--;
                    }
                }
                answer[size++] = taken;  // viz: take
            }
        }
        answer[size++] = left;
        return java.util.Arrays.copyOf(answer, size);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] kind = new int[q], model = new int[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.nextInt();
            model[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : serveBelt(q, kind, model)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
