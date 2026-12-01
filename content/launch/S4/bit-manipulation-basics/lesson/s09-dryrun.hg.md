Chalo x = 182 = `10110110` ke set bits ek ek karke utaarein, sabse neeche wala pehle. Loop ka har turn 3 kaam karta hai. `low = x & -x` sabse neeche ka set bit value ki tarah dhoondhta hai. Trailing zeros ki ginti uska index deti hai. Phir `x = x & (x - 1)` use clear karta hai.

| turn | pehle x | x bits me | low = x & −x | index | x & (x − 1) |
|---|---|---|---|---|---|
| 1 | 182 | `10110110` | 2 | 1 | 180 |
| 2 | 180 | `10110100` | 4 | 2 | 176 |
| 3 | 176 | `10110000` | 16 | 4 | 160 |
| 4 | 160 | `10100000` | 32 | 5 | 128 |
| 5 | 128 | `10000000` | 128 | 7 | 0 |

Loop 5 baar chalta hai, har set bit ke liye ek baar, aur x 0 hone par rukta hai. To 182 me 5 set bits hain, 1, 2, 4, 5 aur 7 par, aur sach me 2 + 4 + 16 + 32 + 128 = 182.

Table me dekhne layak 3 baatein:

- **Sirf sabse neeche ka 1 badalta hai.** Har row me x aur `x & (x - 1)` theek 1 bit me alag hain. Uske upar ka har bit wahi rehta hai.
- **Loop popcount(x) baar chalta hai**, 8 baar nahi aur 64 baar nahi. Kam set bits wale 64-bit number ke liye ye saare bits par loop se bahut tez hai. Builtin aur bhi tez hai.
- **low aur index ek hi baat kehte hain**: har row me low = 2^index. 2 = 2^1, 16 = 2^4 aur 128 = 2^7.

Dry-run program loop se pehle 1 line, har turn ki 1 line aur aakhir me ginti print karta hai. Player me cells x ke 8 bits hain, bit 7 baayen aur bit 0 daayen. Chamakta cell wo bit hai jo turn ne abhi clear kiya, aur variables x, low, index aur ab tak ki ginti dikhate hain. Play dabane se pehle table ke aakhri 3 columns dhak do aur unhe khud bharo.
