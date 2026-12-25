School apne classrooms khulne par ek log print karta hai. **Class `Classroom` likho** taaki neeche wali lines sahi waqt par aayein.

- Jab class **pehli** baar use ho (pehla object, ya `notice` ki pehli call), aur sirf tab: `gate opens`.
- Har naye object ke liye pehle `room K: desks set`, jahan `K` pehle object ke liye `1`, doosre ke liye `2`, aur aise hi. Phir uske constructor se:
  - `Classroom()` `room K: waiting for teacher` print karta hai;
  - `Classroom(String teacher)` `room K: NAME takes charge` print karta hai, teacher ke naam ke saath.
- `static void notice()` `notice: N rooms open` print karta hai, jahan `N` ab tak bane objects ki ginti hai.
- `PERIODS` ek constant hai jo `8` ke barabar hai. **Use padhne se gate nahi khulna chahiye**: use `static final int PERIODS = 8;` declare karo.

Class ke aas paas ka program likha hua hai. Wo `q` commands chalata hai: `open` `new Classroom()` banata hai, `teach NAME` `new Classroom(NAME)` banata hai, `notice` `Classroom.notice()` call karta hai, aur `periods` `periods ` ke baad `Classroom.PERIODS` print karta hai.
