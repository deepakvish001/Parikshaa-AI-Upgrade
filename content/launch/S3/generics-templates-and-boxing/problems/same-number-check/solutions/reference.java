import java.io.*;

public class Main {
    // Deliberately primitive: int values compared with == compare the numbers themselves.
    // With Integer objects, == would compare references and fail outside -128..127.
    // If you ever must keep Integer (in a List or a generic class), compare with equals().
    static boolean same(int a, int b) {
        return a == b;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            in.nextToken();
            int a = (int) in.nval;
            in.nextToken();
            int b = (int) in.nval;                     // viz: read
            if (same(a, b)) {
                out.append("YES\n");                   // viz: yes
            } else {
                out.append("NO\n");                    // viz: no
            }
        }
        System.out.print(out);
    }
}
