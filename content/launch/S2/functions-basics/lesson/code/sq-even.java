public class Main {
    // Takes one int, gives back its square.
    static int sq(int x) {
        return x * x;
    }

    // Takes one int, gives back true if it is even.
    static boolean isEven(int n) {
        return n % 2 == 0;
    }

    public static void main(String[] args) {
        System.out.println(sq(7));
        System.out.println(sq(-3));
        System.out.println(isEven(10) ? "even" : "odd");
        System.out.println(isEven(-7) ? "even" : "odd");
    }
}
