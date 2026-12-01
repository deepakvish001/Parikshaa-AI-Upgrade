public class Main {
    // One record: everything about one student, under one name.
    static class Student {
        String name;
        int marks;

        Student(String name, int marks) {   // constructor: fills the fields
            this.name = name;
            this.marks = marks;
        }
    }

    public static void main(String[] args) {
        Student a = new Student("Riya", 87);    // new makes the object
        Student b = new Student("Kabir", 92);
        System.out.println(a.name + " " + a.marks);
        System.out.println(b.name + " " + b.marks);
        b.marks += 3;          // fields are normal variables
        System.out.println(b.name + " now has " + b.marks);
    }
}
