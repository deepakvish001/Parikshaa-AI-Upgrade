**Write two functions** using the types in the starter: `Date` with the members `day`, `month`, `year`, and `Student` with `roll`, `birth` and `joined`, where `birth` and `joined` are of type `Date`.

- `int age_at_joining(Student s)` returns the number of **completed** years on the joining day. A child completes a year on the birthday itself.
- `int born_after(Date a, Date b)` returns 1 if date `a` is later than date `b`, else 0.

A child born on 29 February completes a year on 1 March in a year that has no 29 February.

The program prints every child's age, and at the end the roll number of the youngest child (born latest). If several were born on that date, the first of them is printed.
