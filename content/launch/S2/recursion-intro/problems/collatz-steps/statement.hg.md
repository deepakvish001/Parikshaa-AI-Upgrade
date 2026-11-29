School ke maths club me Kavya apne doston ke saath ek number game khelti hai. Ek number `n` se shuru karo. Ek **step** me:

- agar `n` even hai, wo `n / 2` ban jaata hai;
- agar `n` odd hai, wo `3n + 1` ban jaata hai.

Tab tak chalte raho jab tak number `1` na ho jaaye. Jaise, `5 → 16 → 8 → 4 → 2 → 1` me 5 steps lagte hain. Aaj tak kisi ko aisi shuruaat nahi mili jo 1 tak na pahunche, aur is samasya ke har `n` ke liye ye pahunchta hai.

Tumhe `t` numbers milte hain. **Har `n` ke liye print karo ki 1 tak pahunchne me kitne steps lagte hain.** Agar `n` pehle se `1` hai, to jawab `0` hai.

Ise ek recursive function `stepsToOne(n)` se likho (Python aur C me: `steps_to_one`):

- base case `n = 1` hai: koi step nahi chahiye;
- warna ek step karke agla number lo, aur jawab `1 + stepsToOne(next)` hai.

Raaste ke numbers `n` se bahut bade ho sakte hain: `10^6` se chhote kuch `n` ke liye wo `5 · 10^10` paar kar jaate hain. `n` ke liye 64-bit number lo (C++ aur C me `long long`, Java me `long`).
