A cricket coach has the attendance of two net practice days, Monday and Tuesday, each as a set of player names.

**Write the class `Attendance`** with three `static` methods. Each takes two `Set<String>` and returns a new set:

- `both(a, b)`: the players in `a` and also in `b`.
- `onlyFirst(a, b)`: the players in `a` but not in `b`.
- `onlyOnce(a, b)`: the players who are in exactly one of the two.

**The two sets given to you must not change.** The coach reads them again later. The program around the class is written for you: it calls the three methods on Monday and Tuesday, prints each result in dictionary order, and then prints the two days again.
