import java.io.*;

public class Main {
    // Bug: s += ... on a String. Strings never change, so every += builds a new String and copies
    // the whole line so far. For n = 10^5 that is about 3 * 10^10 characters copied: far too slow.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        String s = "";
        for (int i = 1; i <= n; i++) {
            if (i > 1) s += ", ";
            s += i;
        }
        System.out.println(s);
    }
}
