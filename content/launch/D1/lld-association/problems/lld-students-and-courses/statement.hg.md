**`Student` aur `Course` classes likho**, taaki ek taraf bana link turant doosri taraf bhi dikhe.

- `Student(name)` ke ye methods hain:
  - `name()` naam return karta hai.
  - `enrol(course)` student ko course mein daalta hai. True return karta hai, ya false jab dono pehle se jude hain; tab kuch nahi badalta.
  - `drop(course)` link khatam karta hai. True return karta hai, ya false jab link tha hi nahi.
  - `courses()` student ke `Course` objects ki list return karta hai.
- `Course(name)` ke paas apni taraf se wahi sab hai: `name()`, `enrol(student)`, `drop(student)` aur `students()`, jo `Student` objects ki list hai.

Niyam:

- Kis taraf se call hua, isse farak nahi padta. `student.enrol(course)` ke baad course ke paas student hai, aur `course.enrol(student)` ke baad student ke paas course hai. `drop` mein bhi yahi hai.
- Dono lists usi kram mein hain jisme link bane. Jo link khatam hokar phir bane, wo aakhir mein jaata hai.
- `courses()` aur `students()` **har baar nayi list** return karte hain. Call karne wala use badal sakta hai, aur usse koi link nahi badalta.

Objects tumhari classes ke aas paas ka program banata hai. Wo do students ko, ya do courses ko, ek hi naam kabhi nahi deta.
