Notes ke number `1, 2, ..., m` hain, aur **melody** theek `L` notes ki sequence hai. **Manzoor melodies gino, modulo `1000000007`.**

- Melody tabhi manzoor hai jab **har do padosi notes ka greatest common divisor 1 ho**.
- List `banned` ke notes kahin nahi aa sakte.
- Agar har note banned hai, to jawab `0` hai.
- Note `1` lagataar do baar aa sakta hai, kyunki `gcd(1, 1) = 1`. Aur koi note nahi.

Function `countMelodies(m, L, banned)` likho (Python aur C me: `count_melodies`).
