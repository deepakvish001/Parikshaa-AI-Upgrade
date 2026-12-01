import java.util.*;

public class Main {
    // Turn a into the next arrangement in dictionary order and return true.
    // If a is already the last one, return false.
    static boolean nextPermutation(int[] a) {
        // TODO: your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        if (!nextPermutation(a)) {
            System.out.println("last");
            return;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(i > 0 ? " " : "").append(a[i]);
        System.out.println(sb);
    }
}
