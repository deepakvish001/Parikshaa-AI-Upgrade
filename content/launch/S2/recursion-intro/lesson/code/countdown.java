public class Main {
    static void countdown(int n) {
        if (n == 0) {                    // base case: nothing left to count
            System.out.println("Liftoff");
            return;
        }
        System.out.println(n);
        countdown(n - 1);                // the same job on a smaller n
    }

    public static void main(String[] args) {
        countdown(3);
    }
}
