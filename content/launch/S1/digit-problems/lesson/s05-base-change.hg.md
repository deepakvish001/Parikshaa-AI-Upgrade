**Base 10** me 250 ka matlab 2·100 + 5·10 + 0·1: har jagah apni daayein wali se 10 guna keemti hai. Base 2 (binary) me 2 guna, base 8 (octal) me 8 guna, base 16 (hex) me 16 guna. Hex 0 se 9 ke baad letters A = 10 se F = 15 tak use karta hai.

**Decimal se base b, bar-bar bhaag se:** wahi digit loop, 10 ki jagah b. 13 ko binary me:

| n | n / 2 | n % 2 |
|---|---|---|
| 13 | 6 | 1 |
| 6 | 3 | 0 |
| 3 | 1 | 1 |
| 1 | 0 | 1 |

Remainders **aakhri digit pehle** nikalte hain; neeche se upar padho: `1101` (8 + 4 + 0 + 1 = 13).

Arrays ke bina hum inhe rakh kar ulta nahi chhaap sakte. Isliye Udaharan 4 **sabse badi jagah se shuru** karta hai: b ki wo sabse badi power `p` dhoondho jo n se zyada na ho. Har round digit `n / p` hai, baaki `n % p`, aur `p / b` ek jagah daayein le jaata hai. Ab digits baayein se daayein nikalte hain. 10 ya usse bada digit letter `(char)('A' + d - 10)` ki tarah chhapta hai.

Udaharan 4 `250 16` padhta hai aur `FA` chhaapta hai (15·16 + 10 = 250). `250 2` aur `250 8` try karo.

**Wapas decimal:** digits par baayein se `value = value * b + digit` ke saath chalo, wahi kadam jo `rev` me tha. `1101` ke liye: 1, 3, 6, 13. Yahi aapka hands-on task hai.
