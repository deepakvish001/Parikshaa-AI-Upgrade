Har raat builder ka sales system portal ko bhejta hai ki har buyer ke baare mein kya badla. Pehli subah 300 buyers ka phone number gaayab tha, aur `0` wala budget pichhle saal wala ban kar laut aaya tha. Dono teams baithi aur tay kiya ki har tarah ke "kuch nahi" ka kya matlab hai.

**`apply_update(ours, update)` likho.** Dono ek hi buyer ke dict hain: hamara record, aur builder ke update ke fields. Har field ke liye:

- wo **`update` mein nahi hai**: builder uske baare mein kuch nahi keh raha. Hamara rakho.
- uski value `None` hai: builder ne jaan boojh kar mitaya hai. Field ko hamare record se nikaal do.
- uski value khaali text hai ya sirf spaces hain: kisi ne box khola aur khaali chhod diya. Hamara record mat chhuo. Agar hamare record mein ye field hai to uska naam `ask` mein daalo, taaki koi phone karke pooch le.
- baaki har value asli value hai, `0`, `False` aur khaali list `[]` bhi. Use waise hi hamare record mein likho.

Ek dict return karo: `record`, yaani naya record; `changed`, un fields ke naam jo nikaale gaye, jude, ya jinki value alag ho gayi; aur `ask`. Naamon ka kram maayne nahi rakhta: program unhe sort karta hai.
