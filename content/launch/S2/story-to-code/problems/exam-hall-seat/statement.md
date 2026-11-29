A board exam centre in Lucknow has `h` exam halls, numbered from 1, and every hall has exactly `s` seats, also numbered from 1. The students have roll numbers `1, 2, ..., h · s`.

The seats are filled **hall by hall**: roll numbers 1 to `s` sit in hall 1 (roll 1 in seat 1, roll 2 in seat 2, and so on), the next `s` roll numbers sit in hall 2, and so on until the last hall is full.

On the exam morning, students come to the help desk with their roll number. **For each roll number, print the hall and the seat.**

Write it with two functions:

- `hallOf(roll, s)` returns the hall number of a roll number;
- `seatOf(roll, s)` returns the seat number inside that hall.

The program around them reads the input, keeps the asked roll numbers in an array, and prints `hall seat` for each one. Both numbers start at 1, not at 0. A centre can have up to `10^10` students, so a roll number can be bigger than `2147483647`: use a 64-bit type. The same roll number can be asked more than once; answer it every time.
