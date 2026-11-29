Gupta ji ki ek chhoti kirana dukaan hai. Har shaam wo apne ledger me din ki ek line likhte hain. Line ki har entry paison ki ek rakam hai: **positive** rakam aayi, **negative** rakam gayi. Vyast din me kai entries hoti hain; jis din dukaan band thi us din ki **khaali line** hoti hai.

Gupta ji ka bhatija ledger ko ek file me type karta hai. Ab Gupta ji ko do cheezein chahiye:

- har din ke liye, usme **kitni entries** hain aur **unka jod**;
- **kis din ka jod sabse bada tha**.

Teen functions likho:

- `parseLine(line)` ko ek line ka text milta hai aur ye uske numbers ki **nayi list** lautata hai (khaali line ke liye khaali list);
- `sumOf(nums)` ek list ka jod lautata hai;
- `bestLine(sums)` sabse bade jod wale din ka number lautata hai (1 se gina hua).

Koi line nahi batati ki usme kitne numbers hain, isliye **har din ko ek poori line ki tarah padho**.

- Khaali line 0 entries aur jod 0 wala din hai.
- Jod 10^13 jitna bada ya -10^13 jitna chhota ho sakta hai, isliye use 64 bits chahiye.
- Agar kai dinon ka jod sabse bada aur barabar ho, to unme se **pehla** print karo.
