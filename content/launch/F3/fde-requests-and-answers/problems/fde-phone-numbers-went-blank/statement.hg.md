Builder ka raat ka update ek buyer ke hamare record par lagao.

Pehli subah sainkdon buyers ka phone number gaayab tha, aur `0` wala budget pichhle saal wala ban kar laut aaya tha. Tab dono teams ne tay kiya ki har tarah ke "kuch nahi" ka kya matlab hai.

**`apply_update(ours, update)` likho.** Dono ek hi buyer ke dict hain: hamara record, aur update ke fields. Har field ke liye:

- wo **`update` mein nahi hai**: builder uske baare mein kuch nahi keh raha. Hamara rakho.
- uski value `None` hai: builder ne jaan boojh kar mitaya hai. Field ko hamare record se nikaal do.
- uski value khaali text hai ya sirf spaces: kisi ne box khaali chhod diya. Hamara record mat chhuo. Agar hamare record mein ye field hai to uska naam `ask` mein daalo, taaki koi phone karke pooch le.
- baaki har value asli value hai, `0`, `False` aur khaali list `[]` bhi. Use waise hi hamare record mein likho.

**Ek dict return karo**:

- `record`: naya record;
- `changed`: un fields ke naam jo nikaale gaye, jude, ya jinki value alag ho gayi;
- `ask`: teesre niyam wale naam.

Naamon ka kram maayne nahi rakhta: program unhe sort karta hai.
