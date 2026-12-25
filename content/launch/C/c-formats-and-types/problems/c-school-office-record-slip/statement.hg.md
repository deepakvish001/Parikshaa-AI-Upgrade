School office har student ke liye ek slip print karta hai. Values ki C types alag alag hain, aur har ek ko sahi format letter chahiye.

**Function `print_slip(long roll, char house, const char *name, long long fund, unsigned int locker, double km)` likho.** Ye do lines print karta hai:

1. `roll house name fund locker`, ek ek space se alag, saare numbers saadhe base 10 mein;
2. locker code phir se **chhote letters wale hexadecimal mein** aur **octal mein**, phir doori `km` **saadhe decimal mein** aur **exponent form mein**, ek ek space se alag, dono mein point ke baad aam taur ke 6 digits.

Jaise locker `255` aur doori `1.5` ke liye doosri line `ff 377 1.500000 1.500000e+00` hai. Program input padhta hai aur har student ke liye tumhara function ek baar call karta hai.
