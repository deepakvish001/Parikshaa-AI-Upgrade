import java.io.*;
import java.util.*;

// Mistake: lowers the count of the number that leaves, but never removes the key when the count
// reaches 0. HashMap.size() then still counts numbers that are no longer in the window, so a
// window where all k are different looks like it has more than k, and is not counted.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        HashMap<Integer, Integer> cnt = new HashMap<>();
        int good = 0;
        for (int i = 0; i < n; i++) {
            cnt.merge(a[i], 1, Integer::sum);
            if (i >= k) cnt.put(a[i - k], cnt.get(a[i - k]) - 1);
            if (i >= k - 1 && cnt.size() == k) good++;
        }
        System.out.println(good);
    }
}
