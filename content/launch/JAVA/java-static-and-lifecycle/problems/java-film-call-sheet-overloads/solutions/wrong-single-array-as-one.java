import java.io.*;
import java.util.*;

class CallSheet {
    static String call(int value) {
        return "int:" + value;
    }

    static String call(long value) {
        return "long:" + value;
    }

    static String call(Integer value) {
        return "box:" + value;
    }

    static String call(Object value) {
        return "obj:" + value;
    }

    static String call(int... values) {
        if (values.length == 1) return "int:" + values[0];
        long sum = 0;
        for (int x : values) sum += x;
        return "group:" + values.length + ":" + sum;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String kind = in.next();
            String r;
            if (kind.equals("list") || kind.equals("array")) {
                int k = in.nextInt();
                int[] a = new int[k];
                for (int i = 0; i < k; i++) a[i] = in.nextInt();
                if (kind.equals("array")) r = CallSheet.call(a);
                else if (k == 0) r = CallSheet.call();
                else if (k == 1) r = CallSheet.call(a[0]);
                else if (k == 2) r = CallSheet.call(a[0], a[1]);
                else if (k == 3) r = CallSheet.call(a[0], a[1], a[2]);
                else r = CallSheet.call(a[0], a[1], a[2], a[3]);
            } else {
                String v = in.next();
                if (kind.equals("byte")) r = CallSheet.call(Byte.parseByte(v));
                else if (kind.equals("short")) r = CallSheet.call(Short.parseShort(v));
                else if (kind.equals("char")) r = CallSheet.call(v.charAt(0));
                else if (kind.equals("int")) r = CallSheet.call(Integer.parseInt(v));
                else if (kind.equals("long")) r = CallSheet.call(Long.parseLong(v));
                else if (kind.equals("integer")) r = CallSheet.call(Integer.valueOf(v));
                else if (kind.equals("biglong")) r = CallSheet.call(Long.valueOf(v));
                else if (kind.equals("bigchar")) r = CallSheet.call(Character.valueOf(v.charAt(0)));
                else r = CallSheet.call(v);
            }
            out.append(r).append('\n');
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
