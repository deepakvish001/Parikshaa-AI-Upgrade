import java.io.*;
import java.util.*;

public class Main {
    // Negative when a + b is the bigger string (a goes first), positive when b + a is, 0 when equal.
    // The 2 joined strings are compared place by place without building them.
    static int order(String a, String b) {
        int la = a.length(), lb = b.length(), total = la + lb;
        for (int i = 0; i < total; i++) {
            char x = i < la ? a.charAt(i) : b.charAt(i - la);
            char y = i < lb ? b.charAt(i) : a.charAt(i - lb);
            if (x != y) return x > y ? -1 : 1;
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        String[] nums = new String[n];
        for (int i = 0; i < n; i++) {
            nums[i] = st.nextToken();   // viz: read
        }
        Arrays.sort(nums, Main::order);   // viz: sort
        StringBuilder answer = new StringBuilder();
        for (String s : nums) answer.append(s);   // viz: join
        if (answer.charAt(0) == '0') {
            answer = new StringBuilder("0");
        }
        answer.append('\n');
        System.out.print(answer);
    }
}
