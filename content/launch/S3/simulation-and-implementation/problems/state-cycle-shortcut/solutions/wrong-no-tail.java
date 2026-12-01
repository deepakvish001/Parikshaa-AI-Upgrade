import java.io.*;
import java.util.*;

public class Main {
    // Wrong on purpose: finds the first repeat correctly, at night L, but then treats the whole
    // history as the cycle: "the trays repeat every L nights", so night k is night k % L. That is
    // true only when the cycle starts at night 0. With a tail before the cycle it is wrong.
    static int[] nextNight(int[] trays) {
        int count = trays.length;
        ArrayList<Integer> nw = new ArrayList<>();
        for (int t : trays) if (t > 1) nw.add(t - 1);
        nw.add(count);
        int[] res = new int[nw.size()];
        for (int i = 0; i < res.length; i++) res[i] = nw.get(i);
        Arrays.sort(res);
        for (int i = 0, j = res.length - 1; i < j; i++, j--) { int x = res[i]; res[i] = res[j]; res[j] = x; }
        return res;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.resetSyntax();
        st.wordChars('0', '9');
        st.whitespaceChars(0, ' ');
        st.nextToken();
        int t = Integer.parseInt(st.sval);
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = Integer.parseInt(st.sval);
            st.nextToken();
            long k = Long.parseLong(st.sval);
            int[] state = new int[n];
            for (int i = 0; i < n; i++) { st.nextToken(); state[i] = Integer.parseInt(st.sval); }
            Arrays.sort(state);
            for (int i = 0, j = n - 1; i < j; i++, j--) { int x = state[i]; state[i] = state[j]; state[j] = x; }
            HashSet<String> seen = new HashSet<>();
            ArrayList<int[]> states = new ArrayList<>();
            while (states.size() <= k && !seen.contains(Arrays.toString(state))) {
                seen.add(Arrays.toString(state));
                states.add(state);
                state = nextNight(state);
            }
            int[] res = k < states.size() ? states.get((int) k) : states.get((int) (k % states.size()));
            for (int i = 0; i < res.length; i++) {
                if (i > 0) sb.append(' ');
                sb.append(res[i]);
            }
            sb.append('\n');
        }
        System.out.print(sb);
    }
}
