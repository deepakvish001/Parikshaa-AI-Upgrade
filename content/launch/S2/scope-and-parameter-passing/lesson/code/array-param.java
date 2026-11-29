public class Main {
    // The method gets a copy of the reference, so both point to the same array.
    static void addBonus(int[] marks, int bonus) {
        for (int i = 0; i < marks.length; i++) marks[i] += bonus;
    }

    static long total(int[] marks) {
        long s = 0;
        for (int x : marks) s += x;
        return s;
    }

    // Pointing the parameter at a NEW array does not touch the caller's array.
    static void replace(int[] marks) {
        marks = new int[] {0, 0, 0};
        marks[0] = 999;
    }

    public static void main(String[] args) {
        int[] marks = {50, 60, 70};
        replace(marks);
        System.out.println("after replace: " + marks[0] + " " + marks[1] + " " + marks[2]);
        addBonus(marks, 5);
        System.out.println("after addBonus: " + marks[0] + " " + marks[1] + " " + marks[2]);
        System.out.println("total " + total(marks));
    }
}
