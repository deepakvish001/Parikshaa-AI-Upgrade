Ek weaving village me ye kala bunkar `1` ne shuru ki. Baaki har bunkar `i` ko bunkar `teacher[i] < i` ne sikhaya. Har bunkar ek hi motif `motif[i]` jaanta hai, aur kai bunkar same motif jaan sakte hain.

Bunkar `v` ke liye generation `0` me sirf `v` hai, generation `1` me `v` ke students, generation `2` me un students ke students, aur aise hi aage.

Ek museum ek hi bunkar `v` ki line se kam se kam `k` **alag** motifs dikhana chahta hai. Wo `v` ki generations `0, 1, ..., g` ko bulata hai, sirf poori generations.

**Har sawaal `(v, k)` ke liye sabse chhota `g` batao jisme in generations ko kam se kam `k` alag motifs aate hon. Agar `v` ki poori line me `k` se kam motifs hain to jawab `-1`.**

Function `generationsNeeded(n, teacher, motif, questions)` likho (Python aur C me: `generations_needed`) jo har sawaal ke liye ek number lautaye.
