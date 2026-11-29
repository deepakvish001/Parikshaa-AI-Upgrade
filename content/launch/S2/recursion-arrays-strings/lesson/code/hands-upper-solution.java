import java.io.*;

public class Main {
    // How many capital letters are in s[i..]? Pass the index, not a substring.
    static int countUpper(String s, int i) {
        if (i == s.length()) return 0;
        char c = s.charAt(i);
        return (c >= 'A' && c <= 'Z' ? 1 : 0) + countUpper(s, i + 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        System.out.println(countUpper(s, 0));
    }
}
