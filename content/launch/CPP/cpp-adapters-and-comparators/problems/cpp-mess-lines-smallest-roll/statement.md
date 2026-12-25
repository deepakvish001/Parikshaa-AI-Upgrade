A mess has `k` lines. A student with a roll number joins the **back** of one line. The cook serves one student at a time: he looks only at the students standing at the **front** of the lines and takes the one with the **smallest roll number**. The students behind cannot be served until they reach the front, however small their numbers are.

**Write the class `MessHall`:**
- `MessHall(int k)` makes `k` empty lines, numbered 1 to `k`.
- `void join(int line, int roll)` puts a student at the back of a line.
- `pair<int, int> serve()` removes the chosen student and returns `{roll, line}`, or `{-1, -1}` if every line is empty.

All roll numbers in the input are different. The program around the class is written for you. There can be very many lines, so `serve` must not look at all of them.
