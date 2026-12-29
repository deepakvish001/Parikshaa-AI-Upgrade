**`ChoiceQuestion`, `RangeQuestion` aur `Exam` classes likho**, jo timed sections mein online exam chalati hain aur result deti hain.

Do interfaces diye hue hain. `Clock` mein `now()` hai, abhi ka minute. `Question` mein `check(answer)` hai, ek jawab ke marks; ye negative bhi ho sakta hai.

- `ChoiceQuestion(right, marks, penalty)`: jawab `right` par `marks`, kisi aur par `-penalty`.
- `RangeQuestion(low, high, marks)`: jawab sirf digits ka ho aur `low` se `high` tak ho to `marks`, warna `0`.

Program ke paas ek aisi kism ka question bhi hai jo tum nahi jaante.

`Exam(clock)` ke ye methods hain. Jin par (b) likha hai wo true dete hain, ya mana hone par false, aur tab kuch nahi badalta.

- `addSection(name, minutes)` (b): sections jodne ke kram mein aate hain. Naam istemal ho chuka ho, ya koi student start kar chuka ho, to mana.
- `addQuestion(section, id, question)` (b): anjaan section, exam mein kahin bhi istemal hua `id`, ya kisi student ke start ke baad mana.
- `start(student)` (b): is student ke liye pehla section abhi khulta hai. Student pehle start kar chuka ho, ya koi section na ho, to mana.
- `answer(student, id, text)` (b): jawab rakhta hai, purane ki jagah. Question us section mein na ho jo is student ke liye abhi khula hai, to mana.
- `next(student)` (b): khula section hamesha ke liye chhodta hai; agla abhi khulta hai, apne poore time ke saath. Aakhri section ke baad student ka exam khatam. Koi section khula na ho to mana.
- `replaceQuestion(id, question)` (b): purane question ki jagah sudhaara hua question rakhta hai, kabhi bhi. **Saare result, purane bhi, naye question se chalte hain**; rakhe hue jawab wahi rehte hain. Anjaan `id` par mana.
- `openSection(student)`: khule section ka naam, khatam ho to `done`, kabhi start na kiya ho to `absent`.
- `minutesLeft(student)`: khule section mein bache minute, ya `0`.
- `report(student)`: har section ke marks kram se, phir unka total. 0 se neeche wala section 0 gina jaata hai; bina jawab ka question 0 deta hai. Student ka exam khatam hone tak list khaali hai.
- `ranking()`: jinka exam khatam hua unke naam, sabse zyada total pehle. Total barabar ho to jo pehle ke minute par khatam hua, phir alphabetical.

Minute `t` par khula section minute `t + minutes` se pehle tak khula hai. Theek us minute par agla section **apne aap** khulta hai, chahe student kuch na kare; aakhri ke baad student ka exam usi minute par khatam hota hai.

Python mein: `add_section`, `add_question`, `replace_question`, `open_section`, `minutes_left`.
