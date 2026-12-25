Ek ring road par `n` post office hain, number `1` se `n`. Office `i` ki mail van sirf office `i + 1` tak jaati hai, aur office `n` ki van office `1` tak.

Ek subah office `i` me `a[i]` letters aate hain. Uska counter us din zyada se zyada `c[i]` letters sort kar sakta hai, apne aur van se aaye dono milakar. Apna har letter ya to apne counter par sort ho sakta hai, ya apni van me ja sakta hai, jo zyada se zyada `w[i]` letters le jaati hai. Van se aaya letter **aage nahi bheja** ja sakta. Letters bina sort ke bhi reh sakte hain.

`q` changes hote hain. Har change kisi ek office ko `a`, `c` aur `w` ki nayi values deta hai, jo agle change tak rehti hain.

**Har change ke baad batao: ek din me zyada se zyada kitne letters sort ho sakte hain.**

Function `sortedLetters(a, c, w, changes)` likho (Python aur C me: `sorted_letters`). Har change `i, x, y, z` hai: office `i` me ab `a = x`, `c = y`, `w = z`. Har change ke liye ek number lautao. C me unhe diye gaye array `answer` me likho.
