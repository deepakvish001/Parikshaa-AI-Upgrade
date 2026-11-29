import java.io.*;
import java.util.*;

public class Main {
    // true when the two words have the same characters in the same order
    static boolean sameWord(String a, String b) {
        return a == b;              // TODO: this compares references, not text. Fix it.
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String a = st.nextToken(), b = st.nextToken();
        System.out.println(sameWord(a, b) ? "SAME" : "DIFFERENT");
    }
}
