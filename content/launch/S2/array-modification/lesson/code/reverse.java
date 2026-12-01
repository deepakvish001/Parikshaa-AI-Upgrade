public class Main {
    // Reverse in place: swap the two ends and walk inwards.
    static void reverseInPlace(int[] a) {
        int left = 0, right = a.length - 1;
        while (left < right) {
            int t = a[left];
            a[left] = a[right];
            a[right] = t;
            left++;
            right--;
        }
    }

    static void printAll(int[] a) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < a.length; i++) sb.append(i > 0 ? " " : "").append(a[i]);
        System.out.println(sb);
    }

    public static void main(String[] args) {
        int[] odd = {1, 2, 3, 4, 5}, even = {10, 20, 30, 40};
        reverseInPlace(odd);
        reverseInPlace(even);
        printAll(odd);
        printAll(even);
    }
}
