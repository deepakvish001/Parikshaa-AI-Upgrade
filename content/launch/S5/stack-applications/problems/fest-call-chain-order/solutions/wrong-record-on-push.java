import java.io.*;
import java.util.*;

public class Main {
    // Wrong: records a person when she is PUSHED instead of when she is popped.
    // All juniors of a senior are recorded together, before any of them calls her own
    // juniors, so the order is not the real calling order.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        List<List<Integer>> kids = new ArrayList<>();
        for (int v = 0; v <= n; v++) kids.add(new ArrayList<>());
        if (n > 1) {
            StringTokenizer tk = new StringTokenizer(br.readLine());
            for (int i = 2; i <= n; i++) kids.get(Integer.parseInt(tk.nextToken())).add(i);
        }
        StringBuilder out = new StringBuilder("1");
        Deque<Integer> st = new ArrayDeque<>();
        st.push(1);
        while (!st.isEmpty()) {
            int u = st.pop();
            List<Integer> ks = kids.get(u);
            for (int c : ks) out.append(' ').append(c);
            for (int k = ks.size() - 1; k >= 0; k--) st.push(ks.get(k));
        }
        System.out.println(out);
    }
}
