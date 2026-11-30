public class Main {
    // Returns a new reversed array; the input is not touched.
    static int[] reversedCopy(int[] a) {
        int[] b = new int[a.length];
        for (int i = 0; i < a.length; i++) b[i] = a[a.length - 1 - i];
        return b;
    }

    public static void main(String[] args) {
        int[] a = {4, 1, 9};
        int[] b = reversedCopy(a);
        System.out.println("a " + a[0] + " " + a[1] + " " + a[2]);
        System.out.println("b " + b[0] + " " + b[1] + " " + b[2]);
        int[] c = a.clone();    // Java: clone() makes a real copy; c = a would share
        c[0] = 100;
        System.out.println("a[0] " + a[0] + ", c[0] " + c[0]);
    }
}
