Tumhe `t` lines milti hain jisme words aur amounts mile hote hain, jaise `paid 250 for milk and 40 for room b12`. **Har line ke numbers ka sum print karo.** Bina number wali line ka sum `0` hai.

Word number **tabhi ginta hai jab uska har character digit ho**. `b12`, `2nd` ya `x9y` jaise words kuch nahi jodte, chahe unke andar digits hon.

Function `lineTotal(line)` likho. Ise ek poori line milti hai aur ye jod lautata hai. Iske aas-paas ka program lines padhta hai aur tumhara function jo lautata hai wo print karta hai.

Har line me 1 se `10000` words hain, **single spaces** se alag, shuru ya aakhir me koi space nahi. Word me sirf small letters aur digits hain. Number me koi leading zero nahi aur wo zyada se zyada `10^12` hai, isliye ek line ka jod `10^16` tak ho sakta hai: use 64-bit `long long` / `long` me rakho.
