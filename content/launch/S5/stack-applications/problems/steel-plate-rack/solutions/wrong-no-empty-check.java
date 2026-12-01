import java.io.*;
import java.util.*;

public class Main {
    // Wrong: take does not check for an empty rack. On an empty rack sz becomes -1,
    // and a[-1] throws ArrayIndexOutOfBoundsException.
    static int[] a;
    static int sz = 0, cap = 0;

    static boolean pushPlate(int x) {
        if (sz == cap) return false;
        a[sz++] = x;
        return true;
    }

    static int popPlate() {
        sz--;
        return a[sz];
    }

    static int topPlate() {
        if (sz == 0) return -1;
        return a[sz - 1];
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        cap = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        a = new int[cap];
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            st = new StringTokenizer(br.readLine());
            String cmd = st.nextToken();
            if (cmd.equals("put")) {
                out.append(pushPlate(Integer.parseInt(st.nextToken())) ? "OK" : "FULL");
            } else if (cmd.equals("take")) {
                out.append(popPlate());
            } else {
                int got = topPlate();
                out.append(got == -1 ? "EMPTY" : String.valueOf(got));
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
