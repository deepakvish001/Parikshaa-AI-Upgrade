Kai problems ko 2 ya zyaada numbers se bani key chahiye: ek point (x, y), ek ticket (coach, seat), ek segment. Key **1 to 1** honi chahiye: 2 alag tuples ko kabhi same key nahi milni chahiye. 4 tareeke jo chalte hain:

- **64 bits me pack karo:** key = x · W + y, jahan W kisi bhi y se bada ho. Agar 0 ≤ y < W, to key se pair wapas padha ja sakta hai (x = key / W, y = key % W), to koi 2 pairs use share nahi karte. Size check karo: x aur y 10^9 tak aur W = 10^9 + 1 ho, to key zyaada se zyaada lagbhag 10^18 hai, `long long` ki lagbhag 9.2 · 10^18 ki limit se neeche. Negative values ko pehle offset milta hai: x + 10^9 aur y + 10^9 use karo, jo 0 se 2 · 10^9 tak hain, aur W = 2 · 10^9 + 1. Tab sabse badi key lagbhag 4 · 10^18 hai, ab bhi 64 bits ke andar.
- **Separator ke saath text:** `x + "," + y`. Dheema (har key ke liye nayi string), par simple aur kitne bhi parts ke liye safe.
- **C++ me apne hash wala pair,** ya `map<pair<int,int>, int>`, jise hash ki zaroorat hi nahi.
- **Java me record:** `record P(int x, int y) {}` ko `equals` aur `hashCode` muft milte hain. `List<Integer>` ko key mat banao: sahi hai par dheema.

**Hal kiya udaharan 2** 6 (coach, seat) tickets par 6 recipes try karta hai aur pehla clash batata hai. `c + s` (1,12) aur (11,2) dono ko 13 deta hai. `c * 100 + s` tabhi toot jaata hai jab koi seat 99 se aage jaaye: (1,105) aur (2,5) dono 205 dete hain. Bina separator ka text "1" aur "12" ko "112" me chipkaata hai, aur "11" aur "2" ko bhi "112" me. `c + "," + s`, 64-bit wala `c * 1000003 + s` aur apne hash wala pair, teeno 6 alag keys rakhte hain.

Type par bhi nazar rakho. Udaharan 2 ki sabse badi key 40000120007 hai, jo `int` me nahi aati. Java me `int` c ke saath `c * 1000003 + s` chupchaap overflow hota hai; `(long) c * 1000003 + s` likho. C++ me `(long long)c * 1000003 + s` ya `1LL * c * 1000003 + s` likho. Cast multiplication se pehle aana chahiye, baad me nahi.

Jab key ki disha maayne na rakhe, jaise segment jiske 2 sire kisi bhi order me aa sakte hain, to pehle **normalise** karo: chhota sira pehle rakho, phir key banao.
