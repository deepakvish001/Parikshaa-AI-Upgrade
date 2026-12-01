import java.io.*;
import java.util.*;

public class Main {
    // Wrong: adds the numbers in an int. 3 numbers of 10^9 already make 3 * 10^9, more than
    // 2^31 - 1, so the sum wraps around to a negative number (and the best line can change too).
    static int sumOf(ArrayList<Long> nums) {
        int total = 0;
        for (long x : nums) total += (int) x;
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        ArrayList<Integer> sums = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String line = br.readLine();
            if (line == null) line = "";
            ArrayList<Long> nums = new ArrayList<>();
            StringTokenizer st = new StringTokenizer(line);
            while (st.hasMoreTokens()) nums.add(Long.parseLong(st.nextToken()));
            int total = sumOf(nums);
            sums.add(total);
            out.append(nums.size()).append(' ').append(total).append('\n');
        }
        int best = 0;
        for (int k = 1; k < t; k++)
            if (sums.get(k) > sums.get(best)) best = k;
        out.append(best + 1).append('\n');
        System.out.print(out);
    }
}
