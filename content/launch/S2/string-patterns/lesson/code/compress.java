import java.io.*;

public class Main {
    // "aaabcc" -> "a3b1c2": each run of one letter becomes the letter and its length.
    static String compress(String s) {
        StringBuilder out = new StringBuilder();
        int n = s.length();
        int i = 0;
        while (i < n) {
            int j = i;
            while (j < n && s.charAt(j) == s.charAt(i)) j++;   // j stops at the first different letter
            out.append(s.charAt(i));
            out.append(j - i);                                 // the run is s[i..j-1], length j - i
            i = j;                                             // the next run starts where this one ended
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        System.out.println(compress(s));
    }
}
