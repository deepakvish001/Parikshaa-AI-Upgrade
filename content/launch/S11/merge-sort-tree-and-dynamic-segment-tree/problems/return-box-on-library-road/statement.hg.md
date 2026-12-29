Ek sadak par `0` se `10^9` tak ke points par readers rehte hain; ek point par kai reh sakte hain, aur shuru me koi nahi rehta. Events ek ek karke hote hain:

- `1 x w`: point `x` par `w` readers rehne aate hain. Agar `w` negative hai, to point `x` se `-w` readers chale jaate hain.
- `2 a b`: box sirf point `a` se `b` ke beech (dono shaamil) rakh sakte hain. Point `p` par rakhe box ki **cost** saare readers ke `|x - p|` ka jod hai. **`[a, b]` me wo point `p` batao jiski cost sabse kam ho, aur wo cost bhi.** Kai points ki cost sabse kam ho to sabse chhota point lo.

Har type `2` event sirf ek sawaal hai: kuch pakka nahi rakha jaata.

Function `dropBoxes(events)` likho (Python aur C me: `drop_boxes`) jo har type `2` event ke liye (point, cost) ki pair order me lautaye.
