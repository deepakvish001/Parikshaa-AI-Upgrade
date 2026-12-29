Write the class `Student`, a public child of `Person`: `Student s(name, grade)` must first build the `Person` part with the name, and then print `Student of class <grade>`.

The class `Person` is written. Its constructor `Person(const string& name)` prints `Person <name>`, and `name()` gives the name back.

The program makes one `Student` for every pupil and passes it to a function that takes a `const Person&`; that function prints `Welcome <name>`.
