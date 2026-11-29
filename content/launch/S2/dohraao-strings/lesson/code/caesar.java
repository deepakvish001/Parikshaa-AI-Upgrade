import java.io.*;

public class Main {
    // Move each lowercase letter k places forward, wrapping after 'z'; keep everything else.
    static String shiftText(String s, int k) {
        StringBuilder sb = new StringBuilder();
        for (char c : s.toCharArray()) {
            if (c >= 'a' && c <= 'z') sb.append((char) ('a' + (c - 'a' + k) % 26));
            else sb.append(c);
        }
        return sb.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int k = Integer.parseInt(br.readLine().trim());
        String line = br.readLine();     // the text, spaces included
        System.out.println(shiftText(line, k));
    }
}
