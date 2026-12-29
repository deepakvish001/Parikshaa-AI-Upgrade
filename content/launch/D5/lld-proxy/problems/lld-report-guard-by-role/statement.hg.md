**`AccessRules` aur `GuardedReport` classes likho**, taaki report utni hi istemal ho jitni user ka role ijaazat de.

`User` class di hui hai, jiska `role()` kabhi bhi badal sakta hai, aur `Report` interface. Uske saare methods ek word dete hain:

- `title()`, `read(section)`, `write(section, text)`, `clear(section)`

`AccessRules()` mein shuru mein kuch allowed nahi. Action `read`, `write` ya `clear` hota hai.

- `allow(role, action)` ijaazat deta hai. Do baar allow karna ek baar jaisa hi hai.
- `forbid(role, action)` ijaazat wapas leta hai. Pehle se allowed na ho to kuch nahi hota.
- `can(role, action)` true ya false deta hai. Jo role pehle kabhi nahi dekha wo kuch nahi kar sakta.

`GuardedReport(real, user, rules)` khud ek `Report` hai aur report `real` ke aage khada hota hai:

- `title()` har role ke liye khula hai.
- `read` ko action `read` chahiye. `write` ko `write` chahiye. `clear` ko `write` aur `clear` **dono** chahiye.
- User kar sakta ho to guard call `real` tak pahunchata hai aur uska jawab bina badle deta hai.
- Warna `denied` deta hai, aur `real` ko **bilkul call nahi karta**.

Call ke waqt ka role aur rules gine jaate hain, guard banne ke waqt ke nahi. Role ke naam kuch bhi ho sakte hain: tumhari classes unme se kisi ko na jaanein.

`real` koi bhi `Report` ho sakti hai, aisi kism bhi jo tumne dekhi nahi, ya ek aur guard.

Python mein method ka naam `set_role` hai.
