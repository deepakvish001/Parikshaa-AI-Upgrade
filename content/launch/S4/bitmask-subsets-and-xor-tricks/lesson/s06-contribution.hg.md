Bahut se problems saare pairs ya saare stretches par ek total maangte hain: saare pairs par `a[i] ^ a[j]` ka jod, saare stretches ke ORs ka jod, wagairah. Ye lagbhag n^2 / 2 hain, n = 10^5 ke liye bahut zyada. Trick hai **ek baar me 1 bit dekho**.

Har result apne bits me toot jaata hai: x = b par (x ka bit b) · 2^b ka jod. To results ka jod b par 2^b guna un results ki ginti ka jod hai jinme bit b set hai. Aur `a ^ c`, `a & c` ya `a | c` ka bit b sirf a aur c ke bit b par depend karta hai. 1 bit ke liye har value bas 0 ya 1 hai. To tumhe ginna hai ki kitne pairs ya stretches bit b par 1 dete hain. Wo ginti aksar ek chhota formula hoti hai.

**Saare pairs par.** Bit b par, `ones` un values ki ginti ho jinme bit b set hai, aur `zeros = n - ones`.

| result | bit b = 1 wale pairs | kyun |
|---|---|---|
| `a[i] & a[j]` | ones · (ones − 1) / 2 | dono me bit hona chahiye |
| `a[i] \| a[j]` | n(n − 1)/2 − zeros · (zeros − 1)/2 | saare pairs, minus wo jinme kisi me nahi |
| `a[i] ^ a[j]` | ones · zeros | 2 me se theek 1 me hai |

Phir har b ke liye jawab me `count << b` jodo. 2^30 se chhoti values ke liye ye O(30 · n) time hai. OR wali line ek aam chaal use karti hai: ulta ginna aasaan hai. "Kam se kam 1 me bit hai" matlab saare pairs minus "kisi me nahi".

Yahi idea odd XOR wale pairs ginta hai (sirf bit 0), ya saare pairs par alag bits ki ginti jodta hai (ones · zeros, bina 2^b ke).

**Saare stretches par.** Bit b fix karo aur use 0s aur 1s ki ek row ki tarah dekho. Stretches ke OR ke liye, ek stretch ke OR me bit b hai jab tak uski saari values me wahan 0 na ho. z zeros ke ek run me aise z(z + 1)/2 stretches hain. To ginti n(n + 1)/2 minus zeros ke runs par z(z + 1)/2 ka jod hai. Stretches ke AND ke liye wo stretches gino jo 1s ke runs ke andar hain. Stretches ke XOR ke liye us 1 bit ka prefix XOR use karo: ek stretch me bit b set hai jab uske 2 prefix bits alag hon, to ginti (bit 0 wale prefixes) · (bit 1 wale prefixes) hai.

**Jab sirf odd ya even maayne rakhe.** Bahut si values ke XOR me jo value even baar aaye wo cancel ho jaati hai. To "saare stretches ke XORs ka XOR" ke liye tumhe bas ye jaanna hai ki har a[i] odd number of stretches me hai ya nahi. a[i] i · (n − i + 1) stretches me hai, positions 1 se. Jawab un a[i] ka XOR hai jinki ginti odd hai.

**Overflow.** Gintiyan badi ho jaati hain. n = 10^5 ke liye ones · zeros 2.5 · 10^9 ho sakta hai, jo `int` se zyada hai. Gintiyan `long long` ya `long` me rakho. Phir check karo ki total fit hota hai. n = 10^5 aur har value 2^30 − 1 ke saath saare pairs par ANDs ka sabse bada jod lagbhag 5.4 · 10^18 hai. Ye 2^63 − 1 ≈ 9.2 · 10^18 se neeche hai, to signed 64-bit total safe hai.

Hal kiya udaharan 4 6 values leta hai, `12 5 9 14 7 3`, aur bits 0 se 3 ke liye ek table print karta hai: ones, zeros, aur un pairs ki ginti jinke AND aur jinke OR me bit hai. Jaise bit 0 me 4 ones aur 2 zeros hain, to 4 · 3 / 2 = 6 pairs ke AND me ye hai aur 15 − 1 = 14 ke OR me. Totals AND ke liye 60 aur OR ke liye 190 hain, aur saare 15 pairs par loop bhi yahi kehta hai. Aakhri line n = 10^5 ke liye upar wala worst case print karti hai.
