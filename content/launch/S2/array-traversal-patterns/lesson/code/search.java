public class Main {
    // First index of x in a, or -1 if x is not there.
    static int findFirst(int[] a, int x) {
        for (int i = 0; i < a.length; i++)
            if (a[i] == x) return i;   // stop at the first match
        return -1;                     // only after checking every box
    }

    public static void main(String[] args) {
        int[] rolls = {12, 7, 33, 7, 21};
        System.out.println(findFirst(rolls, 7));
        System.out.println(findFirst(rolls, 21));
        System.out.println(findFirst(rolls, 40));
    }
}
