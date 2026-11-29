import java.io.*;
import java.util.*;

public class Main {
    // Wrong: == on two Strings asks whether they are the same object in memory.
    // Two words read from input are two different objects, so equal words print DIFFERENT.
    static boolean sameWord(String a, String b) {
        return a == b;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String a = st.nextToken(), b = st.nextToken();
            out.append(sameWord(a, b) ? "SAME" : "DIFFERENT").append('\n');
        }
        System.out.print(out);
    }
}
