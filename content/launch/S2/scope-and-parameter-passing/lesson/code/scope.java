public class Main {
    static int calls = 0;   // a static field: every method can see it

    static int addTen(int x) {
        calls++;                 // changes the field
        int result = x + 10;     // local: lives only inside this call
        return result;
    }

    public static void main(String[] args) {
        int x = 5;   // main's own x, a different box from addTen's x
        System.out.println(addTen(x) + " " + addTen(1));
        System.out.println("x is still " + x + ", calls = " + calls);
        for (int i = 0; i < 2; i++) {
            int inside = i * 100;   // exists only in this loop body
            System.out.println(inside);
        }
    }
}
