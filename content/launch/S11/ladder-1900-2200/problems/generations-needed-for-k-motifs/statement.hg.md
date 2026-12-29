Bunkar teachers aur students ka ek tree banate hain, aur har ek theek ek motif jaanta hai. **Har sawaal `(v, k)` ke liye sabse chhota `g` batao jisme bunkar `v` ki generations `0, 1, ..., g` ko kam se kam `k` alag motifs aate hon.** Agar `v` ki poori line me `k` se kam motifs hain to jawab `-1`.

- Kala bunkar `1` ne shuru ki. Baaki har bunkar `i` ko bunkar `teacher[i] < i` ne sikhaya.
- Bunkar `i` motif `motif[i]` jaanta hai; kai bunkar same motif jaan sakte hain.
- Generation `0` me sirf `v` hai, generation `1` me `v` ke students, generation `2` me un students ke students, aur aise hi aage.
- Sirf poori generations li jaati hain.

Function `generationsNeeded(n, teacher, motif, questions)` likho (Python aur C me: `generations_needed`) jo har sawaal ke liye ek number lautaye.
