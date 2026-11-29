2 more programs put the comparison rules to work.

**Worked example 3: sorting Edges, and a set of Points.** By weight, then `u`, then `v`, 4 edges come out as 0-2(2), 0-1(4), 1-2(4), 2-3(5); the 2 edges of weight 4 tie, so `u` decides. Then a lambda sorts them heaviest first, with a tie rule inside. `std::sort` is **not stable**: without that rule C++ may put 0-1 and 1-2 in either order, while Java's object sort keeps the old order. Last, 5 points go into a `set<Point>` or `TreeSet<Point>`; 2 are repeats, so 3 stay, and the smallest is (0, 3).

**Worked example 4: a rank list with plain data.** 5 students: a C++ `struct` filled with `{"Ravi", 72}`, a 1-line Java `record`. Marks go high to low, and equal marks by name: Asha and Dev both have 91, so Asha is first. Java says it as `Comparator.comparingInt(Student::marks).reversed().thenComparing(Student::name)`.

`topMarks` takes `const vector<Student>&`. Without `&`, every call copies all students; with 10^5 students and 10^5 calls that is 10^10 copies. Java passes the reference, so nothing is copied.
