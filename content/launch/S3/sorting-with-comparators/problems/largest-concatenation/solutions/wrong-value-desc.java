import java.io.*;
import java.util.*;

public class Main {
    // Bug: puts the biggest numbers first (more digits first, then bigger text). That gives 10 9 -> 109,
    // but 9 10 -> 910 is bigger.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        String[] nums = new String[n];
        for (int i = 0; i < n; i++) nums[i] = st.nextToken();
        Arrays.sort(nums, (a, b) -> a.length() != b.length() ? Integer.compare(b.length(), a.length()) : b.compareTo(a));
        StringBuilder answer = new StringBuilder();
        for (String s : nums) answer.append(s);
        if (answer.charAt(0) == '0') answer = new StringBuilder("0");
        System.out.println(answer);
    }
}
