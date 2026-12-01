Neha Indore me apne school ka coding club chalati hai. Practice ke liye juniors program ka sirf brackets wala dhaancha type karte hain, chaar tarah ke brackets se: round `()`, square `[]`, curly `{}` aur angle `<>`.

Brackets ki string **balanced** hai jab har opener baad me usi kind ke closer se band ho, aur do pairs kabhi ek doosre ko cross na karein. To `<[]>()` balanced hai, par `([)]` nahi: `[` ke andar khula `(` pehle band hona chahiye. Khaali string bhi balanced hai.

Neha ka checker dhaanche ko shuru se padhta hai aur jaanna chahta hai ki uski shuruaat ka kitna hissa theek hai. **Prefix** string ke shuru ke kuch characters hain, ya poori string.

**Har string ke liye uske sabse lambe balanced prefix ki lambai print karo.** Agar khaali prefix ke alawa koi prefix balanced nahi hai, to `0` print karo.

Ek function `longestBalancedPrefix(s)` likho (Python aur C me: `longest_balanced_prefix`) jo ek string ke liye ye lambai lautaye.

Jaise, `([]){<}>` me lambai 4 ka prefix `([])` balanced hai. Lambe prefixes nahi hain: `{<}` me aakhri bracket galat kind band karta hai, aur jis prefix me ye galti ho wo kabhi balanced nahi ho sakta.
