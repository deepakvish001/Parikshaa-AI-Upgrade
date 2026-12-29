Class `PostOffice` likho, jo letters ko bags mein daale, har bag mein zyada se zyada `room`. Naya letter aakhri bag mein; wo bhara ho ya bag na ho to naya bag.

Clerks har letter ka pointer rakhte hain, to **bag mein pada letter kabhi copy ya move na ho**. Type `Letter` har copy aur move ginta hai.

- `PostOffice(int room)`
- `Letter* add(int stamp)`: is stamp wala naya `Letter` office mein daalo aur uska address lautaao. Banane mein koi `Letter` copy ya move na ho, naya bhi nahi.
- `void takeLast()`: sabse naya letter hatao. Khaali hua bag phenk do. Letter na ho to kuch nahi.
- `int stampAt(int b, int k) const`: bag `b` ke letter `k` ka stamp, dono `1` se, na ho to `-1`.
- `int bagCount() const`: bags ki ginti.

Ant mein program pointers se stamps jodta hai, par tabhi jab kuch copy ya move na hua ho.
