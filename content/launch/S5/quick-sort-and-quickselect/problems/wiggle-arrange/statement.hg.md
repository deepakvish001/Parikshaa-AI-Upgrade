Diwali se pehle, Gupta Sweets saamne wali shelf par mithai ke dibbon ki ek line lagati hai. Maalik ka beta Mohit chahta hai ki line ek **lehar** jaisi dikhe: halka, bhaari, halka, bhaari, aur aise hi aage. Baayen se daayen wazan `b[0], b[1], ..., b[n − 1]` hon, to lehar ka matlab hai

`b[0] < b[1] > b[2] < b[3] > b[4] < ...`

Yaani har even jagah (0, 2, 4, ...) wala dibba apne padosiyon se halka hai, aur har odd jagah wala dibba apne padosiyon se bhaari. Nishan strict hain: barabar wazan ke do dibbe kabhi agal-bagal nahi khade ho sakte. Ek dibbe wali shelf lehar hai.

Kai lines lehar ho sakti hain, isliye dukaan ka ek pakka niyam hai. Wazan sort karo. **Halka half**, yaani `⌈n / 2⌉` sabse halke dibbe, even jagahon par jaata hai, aur **bhaari half**, yaani baaki, odd jagahon par. Har half ke andar sabse bhaari dibba baayen se pehle aata hai. Wazan `3 1 4 1 5` ke liye halka half `1 1 3` hai aur bhaari half `4 5`, to line `3 5 1 4 1` banti hai.

Tumhe `t` shelves milti hain. **Har shelf ke liye, agar in dibbon ki koi bhi lehar mumkin hai to dukaan ke niyam wali line print karo, aur agar koi lehar mumkin nahi to `-1`.** Humne check kiya hai ki jab bhi koi lehar hoti hai, dukaan ke niyam wali line ek lehar hoti hai, to jawab saaf tay hai.

Do functions likho:

- `quickSort3(a, lo, hi)` (Python me `quick_sort3(a)`, jo ek nayi sorted list lautata hai; C me `quick_sort3`): quick sort se sort karo, **random** pivot ke saath aur `< v`, `== v` aur `> v` me three-way split ke saath. Kai dibbon ka wazan ek jaisa ho sakta hai, aur hidden tests me aise wazan hain jo pehle se sorted hain, ulte hain, pehle badhte phir ghatte hain, aur sab barabar hain. Fixed pivot wala sort un par time se bahar chala jaata hai. (Tumhari language ka library sort bhi theek hai.)
- `waveOrder(a)` (Python aur C me: `wave_order`): dukaan ke niyam wali line banao aur lautao, ya agar wo lehar nahi hai to khaali result lautao.
