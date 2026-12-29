Tay karo ki naya chat helper purane ki jagah le sakta hai ya nahi: sawaalon ka koi slice saaf taur par bura hua ho to roko.

Purane aur naye ne **wahi** `q` sawaal hal kiye. `old[j]` aur `new[j]` sawaal `j` ka jawab sahi ho to 1, warna 0. Har tag ("refund", "night ride", "Hindi") ek **slice** hai: `tags[i, j]` 1 hai jab sawaal `j` slice `i` me ho. Sawaal kai slices me ho sakta hai, ya kisi me nahi.

Sawaal **toota** jab purana sahi tha aur naya galat. **Theek hua** jab ulta ho. Baaki sawaal badlaav ke baare me kuch nahi batate.

**Nuksaan ka saboot.** `b` toote aur `f` theek hue sawaalon wale slice me itna nuksaan kismat se hone ki chance

$$p = P(X \ge b), \quad X = \text{heads in } b + f \text{ throws of a fair coin}$$

`b + f` = 0 par $p = 1$ aata hai.

**Bahut slices.** Kuch sirf kismat se bure dikhte hain, isliye har $p$ badhaya jaata hai. `s` slices ko $p$ ke badhte order me rakho. Pehle ko `s` se guna karo, doosre ko `s - 1` se, aur aakhri ko 1 se. Badhayi value kabhi 1 se upar nahi, aur order me pehle wale slice ki badhayi value se neeche nahi. Slice **blocked** hai jab uski badhayi value zyada se zyada `alpha` ho.

**Faayde ka saboot.** Saare `q` sawaalon par (har ek ek baar), $g$ wo chance hai ki usi coin se kam se kam utne **theek hue** sawaal aayein jitne dikhe.

**Faisla.** Koi slice blocked ho to `stop`. Warna $g \le$ `alpha` ho to `ship`. Warna `wait`: aur sawaal chahiye.

**`release_gate(old, new, tags, alpha)` likho.** `tags` ki shape `(s, q)` hai. Slices ke order me badhayi values ka array, phir $g$, phir faisla string me return karo. Inputs ko mat badalna.
