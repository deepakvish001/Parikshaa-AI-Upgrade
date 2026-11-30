import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reads the sign of compareTo the other way round. a.compareTo(b) > 0 means a comes
    // AFTER b, but this code returns a, so it prints the word that comes second.
    static String firstInOrder(String a, String b) {
        int c = a.compareTo(b);
        if (c > 0) return a;
        if (c < 0) return b;
        return "EQUAL";
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            out.append(firstInOrder(st.nextToken(), st.nextToken())).append('\n');
        }
        System.out.print(out);
    }
}
