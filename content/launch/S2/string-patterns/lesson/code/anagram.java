import java.io.*;
import java.util.*;

public class Main {
    // Same letters, same number of times? (lowercase words)
    static boolean isAnagram(String a, String b) {
        if (a.length() != b.length()) return false;
        int[] cnt = new int[26];
        for (char c : a.toCharArray()) cnt[c - 'a']++;
        for (char c : b.toCharArray()) cnt[c - 'a']--;
        for (int i = 0; i < 26; i++)
            if (cnt[i] != 0) return false;
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String a = st.nextToken(), b = st.nextToken();
            System.out.println(a + " " + b + (isAnagram(a, b) ? " YES" : " NO"));
        }
    }
}
