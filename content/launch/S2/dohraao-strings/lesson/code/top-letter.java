import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        int[] cnt = new int[26];
        for (char c : line.toCharArray()) {
            if (c >= 'A' && c <= 'Z') c = (char) (c - 'A' + 'a');   // ignore case
            if (c >= 'a' && c <= 'z') cnt[c - 'a']++;               // skip spaces and others
        }
        int best = 0;
        for (int i = 1; i < 26; i++)
            if (cnt[i] > cnt[best]) best = i;                      // strict >: a ties to the earlier letter
        System.out.println((char) ('a' + best) + " " + cnt[best]);
    }
}
