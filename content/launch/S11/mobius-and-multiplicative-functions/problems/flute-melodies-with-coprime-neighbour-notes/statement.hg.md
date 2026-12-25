Ek flute teacher notes ko `1, 2, ..., m` number deta hai. **Melody** theek `L` notes ki sequence hai. Teacher melody tabhi manzoor karta hai jab **har do padosi notes ka greatest common divisor 1 ho**. School ki flute par kuch notes kharab hain: wo list `banned` me hain aur kahin nahi aa sakte.

**Manzoor melodies gino, modulo `1000000007`.** Agar har note banned hai, to jawab `0` hai.

Note `1` lagataar do baar baj sakta hai, kyunki `gcd(1, 1) = 1`. Aur koi note nahi.

Function `countMelodies(m, L, banned)` likho (Python aur C me: `count_melodies`).
