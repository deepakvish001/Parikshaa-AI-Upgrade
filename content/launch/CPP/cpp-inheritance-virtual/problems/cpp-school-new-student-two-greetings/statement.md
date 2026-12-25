On the first day of school every new pupil is noted twice: first as a person, then as a student of a class.

The class `Person` is written for you. Its constructor `Person(const string& name)` prints `Person <name>`, and `name()` gives the name back.

**Write the class `Student`, a public child of `Person`.** `Student s(name, grade)` must first build the `Person` part with the name, and then print `Student of class <grade>`.

The program makes one `Student` for every pupil, passes it to a function that takes a `const Person&`, and that function prints `Welcome <name>`.
