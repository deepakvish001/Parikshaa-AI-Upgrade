public class Main {
    static long factorial(int n) {
        if (n <= 1) return 1;            // base case: 0! = 1! = 1
        return n * factorial(n - 1);     // n! = n * (n - 1)!
    }

    public static void main(String[] args) {
        System.out.println("5! = " + factorial(5));
        System.out.println("20! = " + factorial(20));
    }
}
