At a family wedding, the photographer wants one special photo: the **oldest** person of the family in the middle, and the **youngest** person on their lap. He has a list of everyone who came, in the order they arrived: a **name** and an **age** for each person.

You get `n` people. Each person is one record with two fields: a name and an age.

**Print the name of the oldest person on the first line, and the name of the youngest person on the second line.**

If several people share the oldest age, print the one who came **first**. The same rule holds for the youngest. With only one person, or when everyone has the same age, the same name is printed on both lines.

Keep each person as a record: `struct Person` in C++, `static class Person` in Java. Then write **one** function that finds **both** indexes in one pass:

- `oldestAndYoungest(people)` gives back the index of the oldest person and the index of the youngest person. In C++ it fills two `int&` parameters `old` and `young`; in Java it returns `new int[]{old, young}`; in Python it returns `old, young`; in JavaScript it returns `[old, young]`.

The starter code already reads the input and prints the two names.
