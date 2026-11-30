public class Main {
    static int size = 0;   // how many boxes are in use

    static void insertAt(int[] a, int pos, int value) {
        for (int i = size; i > pos; i--) a[i] = a[i - 1];   // shift right, from the end
        a[pos] = value;
        size++;
    }

    static void deleteAt(int[] a, int pos) {
        for (int i = pos; i < size - 1; i++) a[i] = a[i + 1];   // shift left, from pos
        size--;
    }

    static void printUsed(int[] a) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < size; i++) sb.append(i > 0 ? " " : "").append(a[i]);
        System.out.println(sb);
    }

    public static void main(String[] args) {
        int[] a = new int[10];
        for (int x : new int[] {5, 8, 13, 21}) a[size++] = x;
        insertAt(a, 1, 6);
        printUsed(a);
        deleteAt(a, 3);
        printUsed(a);
        insertAt(a, size, 34);   // insert at the end: nothing to shift
        printUsed(a);
    }
}
