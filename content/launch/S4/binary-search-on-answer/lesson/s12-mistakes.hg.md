Ye wo galtiyan hain jo jawab par searches ko sabse zyada todti hain. Har ek samples pass karti hai aur kisi hidden test par fail hoti hai.

- **Aisa check jo monotonic nahi.** "sabse kam stops theek k hain", "jod even hai", "best split x par khatam hota hai": inme se koi F...F T...T nahi chalta. "agar x chalta hai, to x + 1 chalta hai" wala sentence zor se bolo. Agar nahi bol sakte, to search mat karo.
- **Galat direction.** Minimise the maximum ek first true hai (haan par `hi = mid - 1`). Maximise the minimum ek last true hai (haan par `lo = mid + 1`). Inhe badalne se range ka `lo` ya `hi` lautta hai, ya bakwaas.
- **`lo` bahut bada.** Scooter search ko average gap se, ya tank search ko 1 se shuru karna jab 0 possible hai, jawab ko kaat deta hai. Search phir bhi ek number print karta hai, bas galat.
- **`hi` bahut chhota.** `hi = max(t[i])` wala time search tab fail hota hai jab P batches ko sabse dheemi machine par 1 batch se kahin zyada time chahiye. Aisa `hi` chuno jo pakka chale aur bolo kyun.
- **Namumkin case bhoolna.** Agar `hi` bhi fail ho, to first true `hi + 1` lautata hai. Agar problem -1 chahta hai, to uske liye test karo.
- **Check me `int`.** 10^9 ki 10^5 values ka jod 10^14 hai. C++ me jod, values aur `x` `long long` hone chahiye; Java me `long`. Loop variables `lo`, `hi`, `mid` aur `ans` bhi.
- **Overflow karta product ya jod, 64 bits me bhi.** `mid * count`, `x^k`, ya 10^18 ke paas ki 10^5 values ka jod. Multiply se pehle division test use karo, aur jod ko limit paar karte hi rok do.
- **Check me galat greedy.** "har us point par charge karo jahan battery aadhe se kam hai" samajhdaar lagta hai aur zaroorat se zyada stops use karta hai. Check ko kisi bhi greedy ki tarah saabit karo: stays ahead ya exchange, phir chhote inputs par brute force ke khilaaf test karo.
- **Check ke andar sort.** Probes ke beech input nahi badalta. Search se pehle ek baar sort karo.
- **Aadat se real numbers par search.** Agar jawab poora number hona chahiye, to poore numbers par search karo. Agar problem me sach me real jawab hain, to wo ye kehta hai aur precision deta hai; wo ek alag loop hai, aage ke stage ke liye.
- **Division ko galat taraf round karna.** "load a ke liye size x ke kitne trips" `(a + x - 1) / x` hai, `a / x` nahi. 1 kam ginti `ok` ko jaldi haan kehlwa deti hai.

Ek test plan jo in sabko pakadta hai: n = 1; k = 0 aur jitna bada allowed ho utna k; saari values barabar; chhoti values ke beech 1 bahut badi value; `lo` par jawab aur `hi` par jawab; agar problem me ho to ek namumkin case; aur limits par values, taaki 32-bit jod overflow ho.
