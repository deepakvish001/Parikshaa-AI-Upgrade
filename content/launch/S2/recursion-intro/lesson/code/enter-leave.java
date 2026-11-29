public class Main {
    static void visit(int n) {
        if (n == 0) return;
        System.out.println("enter " + n);
        visit(n - 1);                    // this call waits here until visit(n - 1) is done
        System.out.println("leave " + n);
    }

    public static void main(String[] args) {
        visit(3);
    }
}
