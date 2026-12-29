**Write the class `Form`**, so that a school form is filled once and then cloned for each next child.

Filling a new form is slow, because the office must look up the school's address. A clone already has the address, so it must not ask the office.

The interface `Office` is given. Its method `addressOf(school)` returns the address of a school. The program counts how often it is called.

- `Form(office, school)` calls `office.addressOf(school)` exactly once and keeps the answer. The child's name starts as `-` and the grade as `0`.
- `setName(name)` and `setGrade(grade)` change one field of this form.
- `text()` returns four words with single spaces: name, grade, school, address.
- `clone()` returns a **new** form with the same four values as this form has now. It does not call the office.

After `clone()` the two forms have nothing to do with each other: a change on one is never seen on the other. A clone can be cloned too.

A school may move. A form keeps the address it was filled with, and its clones take the address from the form.

In Python the methods are `address_of`, `set_name` and `set_grade`.
