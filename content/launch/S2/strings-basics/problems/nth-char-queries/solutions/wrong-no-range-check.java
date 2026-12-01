import java.io.*;
import java.util.*;

public class Main {
    // Wrong: no range check. A position past the end asks for s.charAt(i - 1) outside the word,
    // and Java throws StringIndexOutOfBoundsException.
    static String nthChar(String s, int i) {
        return String.valueOf(s.charAt(i - 1));
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        int q = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) out.append(nthChar(s, Integer.parseInt(st.nextToken()))).append('\n');
        System.out.print(out);
    }
}
