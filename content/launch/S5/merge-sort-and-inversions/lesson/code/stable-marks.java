public class Main {
    static String[] tmpName;
    static int[] tmpMarks;

    // Sort by marks only. On a tie, take from the left run: input order is kept.
    static void sortByMarks(String[] name, int[] marks, int lo, int hi) {
        if (lo >= hi) return;
        int mid = lo + (hi - lo) / 2;
        sortByMarks(name, marks, lo, mid);
        sortByMarks(name, marks, mid + 1, hi);
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            int from = (marks[i] <= marks[j]) ? i++ : j++;
            tmpName[k] = name[from]; tmpMarks[k] = marks[from]; k++;
        }
        while (i <= mid) { tmpName[k] = name[i]; tmpMarks[k] = marks[i]; k++; i++; }
        while (j <= hi) { tmpName[k] = name[j]; tmpMarks[k] = marks[j]; k++; j++; }
        for (k = lo; k <= hi; k++) { name[k] = tmpName[k]; marks[k] = tmpMarks[k]; }
    }

    public static void main(String[] args) {
        // Already in order of roll number.
        String[] name = {"Asha", "Bilal", "Chitra", "Dev", "Esha", "Farhan"};
        int[] marks = {72, 65, 72, 65, 88, 72};
        tmpName = new String[name.length];
        tmpMarks = new int[name.length];
        sortByMarks(name, marks, 0, name.length - 1);
        for (int k = 0; k < name.length; k++) System.out.println(marks[k] + " " + name[k]);
    }
}
