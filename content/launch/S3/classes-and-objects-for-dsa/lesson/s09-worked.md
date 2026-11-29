2 more programs, each in C++ and Java, put the comparison rules to work.

**Worked example 3: sorting Edges, and a set of Points.** 4 edges are sorted with `operator<` in C++ and `compareTo` in Java: weight first, then `u`, then `v`. The result is 0-2(2), 0-1(4), 1-2(4), 2-3(5). The 2 edges of weight 4 tie, so `u` decides: 0 comes before 1.

Then the same list is sorted heaviest first with a lambda. Look at the tie rule inside it. `std::sort` is **not stable**: without a rule for equal weights, C++ may put 0-1 and 1-2 in either order, while Java's object sort is stable and keeps the old order. A full tie rule gives the same output everywhere.

Last, 5 points go into a `set<Point>` (C++) or a `TreeSet<Point>` (Java). 2 of them are repeats, so only 3 stay, and the first one, the smallest by x and then y, is (0, 3).

**Worked example 4: a rank list with plain data.** 5 students, each a name and marks. C++ uses a `struct` filled with `{"Ravi", 72}`; Java uses a 1-line `record`. The order is marks from high to low, and equal marks by name from A to Z: Asha and Dev both have 91, so Asha comes first. In Java, `Comparator.comparingInt(Student::marks).reversed().thenComparing(Student::name)` says the same rule in 1 line.

The C++ function `topMarks` takes `const vector<Student>&`. Without the `&`, every call would copy all 5 students, strings included. With 10^5 students and 10^5 calls, that is 10^10 copied items. `const` also stops the function from changing the list by mistake. Java needs no `&`: it passes the reference, so the list is never copied.
