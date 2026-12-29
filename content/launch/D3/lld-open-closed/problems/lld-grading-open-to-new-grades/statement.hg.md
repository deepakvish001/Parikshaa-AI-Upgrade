**`GradePolicy` class dobara likho aur `AtLeast` class likho**, taaki school naya grade jod sake aur `GradePolicy` ko phir kabhi kholna na pade.

Starter ka `GradePolicy` aaj chalta hai: 75 marks se `a`, 60 se `b`, 40 se `c`, aur baaki ke liye `f`. Uske grade `if` ki ek chain hain, isliye naye grade ki jagah nahi hai.

`Grade` interface diya hua hai. `name()` grade ka naam hai, aur `fits(marks)` batata hai ki in marks ko ye grade mil sakta hai ya nahi.

- `AtLeast(name, least)` ek `Grade` hai: ye tab fit hota hai jab `marks` `least` ya zyada ho.
- `GradePolicy()` aaj ke teen grade ke saath shuru hota hai aur uske teen methods hain:
  - `addGrade(grade)` ek grade jodta hai.
  - `gradeOf(marks)` pehle fit hone wale grade ka naam deta hai, ya `f` jab koi fit na ho.
  - `names()` saare grades ke naam ki list deta hai, usi order mein jisme unse poochha jaata hai. `f` usme nahi hota.

**Sabse naye grade se sabse pehle poochha jaata hai**, aur aaj ke teen grade aakhir mein aate hain, `a`, `b`, `c` ke order mein. Do grades ka naam same ho sakta hai; dono rehte hain.

Har policy ke apne grade hote hain. Tumhari classes ke aas paas ka program apni ek class `Between` ke grade bhi jodta hai, jo ek mark se doosre mark tak fit hota hai.

Python mein methods ke naam `add_grade` aur `grade_of` hain.
