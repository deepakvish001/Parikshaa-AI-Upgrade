At Gyan Jyoti School, one student leads the morning prayer in the assembly every week. The class monitor keeps a list of student ID numbers: the first ID on the list leads this week.

When the week ends, the student who led goes to the **end** of the list, and everybody else moves **one place forward**. So the list `101 205 150` becomes `205 150 101`.

**Print the list for next week.**

Write the function `rotateLeftOnce(a)`. It must **change the list `a` itself**, in place, and return nothing:

- C++: `void rotateLeftOnce(vector<int>& a)`;
- Java: `static void rotateLeftOnce(int[] a)`;
- Python: `rotate_left_once(a)`.

The program around it reads the list, calls your function once and then prints `a`, on one line with single spaces. So a change that does not reach the caller's list prints the old order.

The list always has at least 1 student. With 1 student the list stays the same. Two students never share an ID in real life, but the list may still contain the same number twice: print every value.
