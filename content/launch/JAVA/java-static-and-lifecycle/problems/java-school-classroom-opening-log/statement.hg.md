Class `Classroom` aise likho ki ye lines sahi waqt par print hon.

- Sirf jab class **pehli** baar use ho (pehla object, ya `notice` ki pehli call): `gate opens`.
- Har naye object par pehle `room K: desks set` (pehle object ka `K` `1`, doosre ka `2`). Phir constructor se:
  - `Classroom()` `room K: waiting for teacher` print kare;
  - `Classroom(String teacher)` teacher ke naam ke saath `room K: NAME takes charge`.
- `static void notice()` `notice: N rooms open` print kare, `N` ab tak bane objects.
- `PERIODS` constant `8` hai. **Ise padhne se gate na khule**: `static final int PERIODS = 8;` declare karo.

Program `q` commands chalata hai: `open` `new Classroom()`, `teach NAME` `new Classroom(NAME)`, `notice` `Classroom.notice()`, aur `periods` `periods ` ke saath `Classroom.PERIODS` print karta hai.
