import java.io.*;

public class Main {
    // 3 to 12 characters; the first is a lowercase letter;
    // every other one is a lowercase letter or a digit.
    static boolean validName(String s) {
        int n = s.length();
        if (n < 3 || n > 12) return false;
        if (!(s.charAt(0) >= 'a' && s.charAt(0) <= 'z')) return false;
        for (int i = 1; i < n; i++) {
            char c = s.charAt(i);
            boolean ok = (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9');
            if (!ok) return false;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = br.readLine().trim();
            out.append(s).append(' ').append(validName(s) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
