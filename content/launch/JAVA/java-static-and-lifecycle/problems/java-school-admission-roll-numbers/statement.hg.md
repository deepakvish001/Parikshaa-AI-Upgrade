School office ek ek karke students ko admit karta hai. Sabse pehle admit hue student ka roll number `1`, agle ka `2`, aur aise hi aage. Office ko ye bhi jaanna hai ki ab tak kitne students join kar chuke hain.

**Class `Student` likho** jisme:

- constructor `Student(String name)` naye student ko agla roll number de;
- is student ke liye `int roll()` aur `String name()`;
- `static int total()` jo batata hai ki kitne `Student` objects bane hain. Jab abhi koi student nahi hai tab bhi chalna chahiye, aur tab `0` de.

Class ke aas paas ka program likha hua hai. Wo `q` commands chalata hai:

- `join NAME` ek student banata hai aur uska roll number print karta hai;
- `total` `Student.total()` print karta hai;
- `show K` `K`-ve join karne wale student ka naam aur roll number print karta hai, ya `none` agar `K` se kam join hue hain.
