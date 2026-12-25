The school office prints a slip for every student. The values have different C types, and each needs the right format letter.

**Write the function `print_slip(long roll, char house, const char *name, long long fund, unsigned int locker, double km)`.** It prints two lines:

1. `roll house name fund locker`, separated by single spaces, all numbers in the ordinary base 10;
2. the locker code again **in hexadecimal with small letters** and **in octal**, then the distance `km` **as a plain decimal** and **in the exponent form**, separated by single spaces, both with the usual 6 digits after the point.

For example, the second line for locker `255` and distance `1.5` is `ff 377 1.500000 1.500000e+00`. The program reads the input and calls your function once for every student.
