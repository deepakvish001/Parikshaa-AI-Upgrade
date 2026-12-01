public class Main {
    // Rotate left by k with a new array: the value at index i goes to index (i - k + n) % n.
    static int[] rotateLeft(int[] a, long k) {
        int n = a.length;
        int r = (int) (k % n);        // rotating by n changes nothing
        int[] b = new int[n];
        for (int i = 0; i < n; i++) b[(i - r + n) % n] = a[i];
        return b;
    }

    static void printAll(int[] a) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < a.length; i++) sb.append(i > 0 ? " " : "").append(a[i]);
        System.out.println(sb);
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 3, 4, 5};
        printAll(rotateLeft(a, 1));
        printAll(rotateLeft(a, 2));
        printAll(rotateLeft(a, 1000000000007L));
    }
}
