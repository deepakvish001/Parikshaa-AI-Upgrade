import java.io.*;
import java.util.*;

public class Main {
    // Correct answers, too slow: on a repeat it throws the set away and scans again from the
    // song after the earlier copy. A playlist that cycles through k songs makes every repeat
    // re-scan about k songs, so the work is about n * k.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        int best = 0, start = 0;
        int left = 0, right = 0;
        HashSet<Integer> seen = new HashSet<>();
        while (right < n) {
            if (!seen.contains(a[right])) {
                seen.add(a[right]);
                right++;
                if (right - left > best) {
                    best = right - left;
                    start = left;
                }
            } else {
                int p = right - 1;
                while (a[p] != a[right]) p--;
                left = p + 1;
                seen.clear();
                right = left;
            }
        }
        System.out.println(best + " " + (start + 1));
    }
}
