Library ki ek shelf `w` millimetre chaudi hai. Kitabein side by side rakhi jaati hain, aur har nayi kitab daayein sire par jaati hai. Shelf ka rule: **kitabon ki motai ka jod shelf ki width se kabhi zyada nahi hota**.

**Class `Shelf` likho**, jisme:

- `Shelf(int width)`: khaali shelf.
- `bool place(int thickness)`: daayein sire par kitab rakhta hai. Refuse hota hai agar `thickness` `0` ya usse kam ho, ya kitab fit na ho.
- `bool takeLast()`: sabse daayin kitab hatata hai. Shelf khaali ho to refuse.
- `bool resize(int width)`: width badalta hai. Refuse hota hai agar nayi width abhi kitabon ki li hui jagah se kam ho, ya negative ho.
- `int books() const` aur `int freeSpace() const`.

Refuse hui call `false` return karti hai aur kuch nahi badalti. Chalne wali call `true` return karti hai.

Class ke aas paas ka program likha hua hai.
