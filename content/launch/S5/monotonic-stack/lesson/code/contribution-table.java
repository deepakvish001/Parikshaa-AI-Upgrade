public class Main {
    // Sum of the minimum of every subarray, worked out one element at a time.
    // a[i] is the minimum of left[i] * right[i] subarrays, where
    //   left[i]  = how many starts we may pick: back to the previous value <  a[i]
    //   right[i] = how many ends we may pick: up to the next value     <= a[i]
    // The < on one side and <= on the other give each subarray to exactly one i.
    public static void main(String[] args) {
        int[] a = {3, 1, 2, 4, 1};
        int n = a.length;
        int[] left = new int[n], right = new int[n], st = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && a[st[top - 1]] >= a[i]) top--;
            left[i] = top == 0 ? i + 1 : i - st[top - 1];
            st[top++] = i;
        }
        top = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (top > 0 && a[st[top - 1]] > a[i]) top--;
            right[i] = top == 0 ? n - i : st[top - 1] - i;
            st[top++] = i;
        }
        StringBuilder out = new StringBuilder();
        out.append("i  a  left  right  subarrays  contribution\n");
        long total = 0;
        for (int i = 0; i < n; i++) {
            long cnt = (long) left[i] * right[i];
            total += cnt * a[i];
            out.append(i).append("  ").append(a[i]).append("  ").append(left[i]).append("     ").append(right[i])
               .append("      ").append(cnt).append("          ").append(cnt * a[i]).append("\n");
        }
        long slow = 0, count = 0;
        for (int l = 0; l < n; l++) {
            int low = Integer.MAX_VALUE;
            for (int r = l; r < n; r++) { low = Math.min(low, a[r]); slow += low; count++; }
        }
        out.append("total by contribution = ").append(total).append("\n");
        out.append("total by all ").append(count).append(" subarrays = ").append(slow).append("\n");
        System.out.print(out);
    }
}
