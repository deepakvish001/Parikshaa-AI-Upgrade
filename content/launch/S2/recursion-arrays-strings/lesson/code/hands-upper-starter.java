import java.io.*;

public class Main {
    // How many capital letters are in s[i..]? Pass the index, not a substring.
    static int countUpper(String s, int i) {
        // TODO: base case i == s.length(); else check s.charAt(i) and add countUpper(s, i + 1)
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        System.out.println(countUpper(s, 0));
    }
}
