public class Main {
    // Remove every copy of x in place, keeping the order. Returns the new size.
    static int removeAll(int[] a, int x) {
        int write = 0;                       // next box to keep a value in
        for (int read = 0; read < a.length; read++)
            if (a[read] != x) a[write++] = a[read];
        return write;
    }

    public static void main(String[] args) {
        int[] a = {3, 0, 7, 0, 0, 5, 9};
        int size = removeAll(a, 0);
        StringBuilder sb = new StringBuilder("size " + size + ":");
        for (int i = 0; i < size; i++) sb.append(' ').append(a[i]);
        System.out.println(sb);
    }
}
