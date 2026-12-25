A hostel gives rooms by a merit list. The register has `n` students, each with a name, marks and the number of late entries.

**Write the function `merit_order(students)`.** `students` is a list of tuples `(name, marks, late)`. Return a new list of the **names only**, in merit order:
- higher `marks` come first;
- with equal marks, fewer `late` entries come first;
- if both are equal, the names come in alphabetical order.

The register itself must stay in its old order. The program around your function prints your list, and then the name that is still first in the register.
