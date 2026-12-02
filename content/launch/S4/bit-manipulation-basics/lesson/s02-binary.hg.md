**Binary.** Base 10 me number 182 ka matlab hai 1 × 100 + 8 × 10 + 2 × 1. Base 2 me har jagah ki value apne daayen wali jagah se dugni hoti hai: 1, 2, 4, 8, 16 aur aage. To 182 = 128 + 32 + 16 + 4 + 2, aur bit 7 se bit 0 tak iske bits `10110110` hain. Hum sabse upar wala bit baayen likhte hain, decimal digits ki tarah, par jagahein daayen se ginte hain, 0 se shuru karke.

| bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|---|---|
| value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| 182 | 1 | 0 | 1 | 1 | 0 | 1 | 1 | 0 |

x ka bit i padhne ke liye x ko i jagah daayen khiskao aur aakhri bit rakho: `(x >> i) & 1`. k bits ki row 0 se 2^k − 1 tak ke numbers rakhti hai. 8 bits 0 se 255 tak rakhte hain, aur 32 bits 4294967295 tak.

**Negative numbers: two's complement.** C++ aur Java dono me `int` ke 32 bits hain aur wo signed hai. Uska sabse upar wala bit, bit 31, **sign bit** hai, aur uski value +2^31 ki jagah −2^31 hai. Baaki har bit apni normal value rakhta hai. 8 bits me ye dekhna aasaan hai: bit 7 ki value −128 hai. To `11111011` hai −128 + 64 + 32 + 16 + 8 + 2 + 1 = −5, aur `10000000` hai −128, sabse chhota 8-bit number. 8 signed bits −128 se 127 tak rakhte hain. 32 signed bits −2147483648 se 2147483647 tak rakhte hain.

**Negative kaise banayein.** Two's complement me −x hai `~x + 1`: har bit flip karo, phir 1 jodo. 5 = `00000101` ke liye flip karne par `11111010` milta hai, aur 1 jodne par `11111011`, jo −5 hai. Ye kyun kaam karta hai? x + ~x me har bit set hai, aur sab 1s wali row −1 hai. To ~x = −1 − x, aur ~x + 1 = −x.

Isse 3 facts nikalte hain, aur baaki chapter inhe use karta hai:

- **−1 sab 1s hai**, har width me. To `~0` −1 hai, aur `~x` hamesha −x − 1 hai.
- **Sabse chhote number ka koi positive jodidaar nahi.** 8 bits me −(−128) phir se −128 hai. 32 bits me `-INT_MIN` fit nahi hota: C++ me ye undefined behaviour hai, aur Java me ye `Integer.MIN_VALUE` hi wapas deta hai.
- **x aur −x ka sabse neeche ka set bit same hai**, aur uske upar har bit ulta hai. Isi liye `x & -x` sirf sabse neeche ka set bit rakhta hai (section 6).

**Machines two's complement kyun use karti hain?** Jodna signed aur unsigned numbers ke liye ek hi tarah kaam karta hai, to chip ko sirf 1 adder chahiye. Aur sirf 1 zero hai, +0 aur −0 nahi.

Hal kiya udaharan 1 7 values ke liye x, ~x, ~x + 1 aur −x ke 8-bit patterns print karta hai, aur check karta hai ki aakhri 2 hamesha match karte hain. 127 wali row dekho: −127 hai `10000001`. −128 wali row dekho: uska negative wo khud hai. Phir 32 bits me −1 aur sabse chhota aur sabse bada `int` dekho.
