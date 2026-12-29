Tumhe ek ledger milta hai jisme har din ki ek line hai. Line me us din ki money entries hain: **positive** paisa aaya, **negative** gaya. Jis din koi entry nahi, uski **line khaali** hai. Nikaalo:

Teen functions likho:

- `parseLine(line)` ko ek line ka text milta hai aur ye uske numbers ki **nayi list** lautata hai (khaali line ke liye khaali list);
- `sumOf(nums)` ek list ka jod lautata hai;
- `bestLine(sums)` sabse bade jod wale din ka number lautata hai (1 se gina hua).

Koi line nahi batati ki usme kitne numbers hain, isliye **har din ko ek poori line ki tarah padho**.

- Khaali line 0 entries aur jod 0 wala din hai.
- Jod 10^13 jitna bada ya -10^13 jitna chhota ho sakta hai, isliye use 64 bits chahiye.
- Agar kai dinon ka jod sabse bada aur barabar ho, to unme se **pehla** print karo.
