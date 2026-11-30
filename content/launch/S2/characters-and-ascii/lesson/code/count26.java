import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();     // one word of lowercase letters
        int[] cnt = new int[26];             // cnt[0] for 'a' ... cnt[25] for 'z'
        for (char c : s.toCharArray()) cnt[c - 'a']++;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < 26; i++)
            if (cnt[i] > 0) out.append((char) ('a' + i)).append(' ').append(cnt[i]).append('\n');
        System.out.print(out);
    }
}
