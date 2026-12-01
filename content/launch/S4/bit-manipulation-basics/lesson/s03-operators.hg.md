C++ aur Java me same 6 bit operators hain, same symbols ke saath. Unme se 4 har bit position par alag se kaam karte hain. 2 shifts bits ko khiskaate hain.

| operator | naam | result ka bit i | 12 = `1100` aur 10 = `1010` ke saath |
|---|---|---|---|
| `a & b` | AND | 1 agar dono bits 1 hain | `1100 & 1010` = `1000` = 8 |
| `a \| b` | OR | 1 agar bits me se kam se kam 1 bit 1 hai | `1100 \| 1010` = `1110` = 14 |
| `a ^ b` | XOR | 1 agar 2 bits alag hain | `1100 ^ 1010` = `0110` = 6 |
| `~a` | NOT | a ka bit, flip kiya hua | `~12` = −13 |
| `a << k` | left shift | a ka bit i − k (0 agar i < k) | `12 << 2` = 48 |
| `a >> k` | right shift | a ka bit i + k | `12 >> 2` = 3 |

Har ek kis kaam ka hai, yaad rakhne ka chhota tareeka:

- **AND rakhta hai.** `x & m` x ke wo bits rakhta hai jahan m me 1 hai aur baaki clear karta hai. Aise use hone wale number ko **mask** kehte hain.
- **OR on karta hai.** `x | m` har wo bit on karta hai jo m me 1 hai.
- **XOR flip karta hai.** `x ^ m` x ke wo bits flip karta hai jahan m me 1 hai.
- **NOT sab kuch flip karta hai.** `~x` = −x − 1, jaisa pichhle section ne dikhaya.
- **Left shift 2^k se guna karta hai**, jab tak koi 1 upar se gire nahi: `5 << 3` = 40.
- **Right shift 2^k se bhaag deta hai aur neeche round karta hai**: `45 >> 2` = 11. Negative number ke liye bhi ye neeche, minus infinity ki taraf round karta hai: −21 >> 2 = −6, jabki −21 / 4 = −5 0 ki taraf round karta hai. Section 7 me ispar aur hai.

**Precedence: dono languages ka jaal.** `&`, `^` aur `|` `==` aur `!=` se kamzor bandhte hain. To C++ me `x & 1 == 0` ka matlab hai `x & (1 == 0)`, jo `x & 0` hai, jo hamesha 0 hai. Java ise compile hi nahi karta, kyunki `1 == 0` ek `boolean` hai. `(x & 1) == 0` likho. Shifts `+` aur `-` se kamzor bandhte hain, to `1 << n - 1` ka matlab `1 << (n - 1)` hai. Kabhi wahi chahiye hota hai, kabhi nahi. Shak ho to brackets lagao: unki koi cost nahi.

**Bitwise aur logical alag hain.** `&&` aur `||` true aur false par kaam karte hain, aur jaldi ruk jaate hain. `&` aur `|` har bit par kaam karte hain, aur hamesha dono sides evaluate karte hain. C++ me `5 && 2` true hai, par `5 & 2` 0 hai, kyunki 5 = `101` aur 2 = `010` me koi bit common nahi. Inhe mila dena C++ me compile hota hai aur galat jawab deta hai. Java me `&&` ko booleans chahiye, to `5 && 2` compile nahi hota.

**Compound forms.** `x &= m`, `x |= m`, `x ^= m`, `x <<= k` aur `x >>= k` dono languages me hain, `+=` ki tarah. Agle section me inhi se 1 bit ko apni jagah par badalte hain.

**Even aur odd.** Bit 0 units bit hai, to `(x & 1) == 1` ka matlab x odd hai. C++ aur Java me negative x ke liye bhi ye chalta hai, kyunki −3 hai `...11111101`. Test `x % 2 == 1` negative odd numbers ke liye fail hota hai, kyunki dono languages me −3 % 2 −1 hai.
