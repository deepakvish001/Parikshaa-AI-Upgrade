public class Main {
    static int sq(int x) {
        return x * x;
    }

    static int sumSq(int a, int b) {
        int first = sq(a);
        int second = sq(b);
        return first + second;
    }

    public static void main(String[] args) {
        System.out.println(sumSq(3, 4));
        System.out.println(sumSq(1, 2));
    }
}
