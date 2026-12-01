Kuch problems sirf ye dekhte hain ki har value kitni baar aati hai. "Kya ye letters palindrome me rearrange ho sakte hain?" sirf ginti par tikta hai: YES jab zyaada se zyaada 1 letter ki ginti odd ho. "Sabse kam numbers delete karo taaki bache saare barabar hon" sabse zyaada aane wali value rakhta hai (hal kiya udaharan 3).

Auzaar:

- lagbhag 10^6 tak ki values: ek array `cnt[v]`, sabse badi value ke hisaab se size;
- lowercase letters: 26 ka array, index `c - 'a'`;
- badi ya negative values: `map` (C++) ya `HashMap` (Java), ya sort karke barabar values ke runs gino.

**Digits** bhi counting hi hain. Sum ya product ka aakhri digit sirf aakhri digits par tikta hai. 10^9 tak ke x ka digit sum zyaada se zyaada 9 · 9 = 81 hai, ek chhoti range jis par loop chala sakte ho.

**Khud se poochne wala pehla sawaal:** "Agar main input ko shuffle karoon, to kya jawab badalta hai? Agar nahi, to gino."
