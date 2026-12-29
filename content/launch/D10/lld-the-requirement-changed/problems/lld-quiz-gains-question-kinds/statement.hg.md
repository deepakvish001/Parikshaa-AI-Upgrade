**Chalte hue `Quiz` ko badhao taaki wo kisi bhi kism ka question, negative marks aur sudhari hui answer key le sake.** Tumhare editor ka code `OneChoice` aur `NumberAnswer` kinds ke saath quiz pehle se chalata hai, aur unki marking `Quiz` ke andar baithi hai.

Jo aaj chalta hai aur waisa hi rehna chahiye:

- `addQuestion(id, question, penalty)`: `id` pehle se liya ho to `false`.
- `answer(student, id, text)`: aisa question na ho to `false`. Usi student ka usi question par doosra answer pehle ki jagah le leta hai.
- `score(student)` student ke points ka jod hai, anjaan student ke liye `0`.
- `ranking()` har us student ko deta hai jiska koi answer kabhi accept hua: sabse zyada score pehle, barabar score alphabetical kram mein.

Jo naya hai:

- `Question` interface diya hua hai. `pointsFor(text)` batata hai ye answer kitne points kamata hai, `0` ya usse upar.
- `OneChoice(marks, right)` `marks` deta hai jab text theek `right` ho, warna `0`.
- `NumberAnswer(marks, low, high)` `marks` deta hai jab text mein sirf digits hon aur uska number `low` se `high` tak ho, dono shaamil, warna `0`.
- `ManyChoice(marks, right)` nayi kism hai. `right` mein saare sahi options ke letters hain, jaise `acd`. Text mein chune hue letters kisi bhi kram mein hain; do baar likha letter ek baar gina jaata hai. Ek bhi galat letter ho to `0`. Warna `marks` × chune hue sahi letters / `right` ke letters, neeche round karke.
- Jo answer `0` points kamata hai wo score se `penalty` kaat leta hai. Answer na dene par kuch nahi katta. Score `0` se neeche ja sakta hai.
- `clear(student, id)` answer wapas leta hai: koi answer na ho to `false`.
- `replaceQuestion(id, question)` answer key sudharta hai: `id` pata na ho to `false`. Penalty wahi rehti hai, aur pehle diye hue saare answers naye question se gine jaate hain.

Program ke paas apni ek kism hai, `LengthAnswer`.

Python mein methods ke naam `add_question`, `replace_question` aur `points_for` hain.
