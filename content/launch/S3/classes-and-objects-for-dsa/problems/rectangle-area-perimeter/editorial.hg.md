## Samasya

**Meena Jaipur me floor tiles lagati hai. Uske plan me har kamra ek rectangle hai jiske corners (x1, y1) aur (x2, y2) hain. Har kamre ka area aur perimeter print karo.**

```
Input:
3
2 3 7 5
0 0 1000000000 1000000000
4 4 5 5

Output:
10 14
1000000000000000000 4000000000
1 4
```

Pehla kamra 5 chauda aur 2 ooncha hai. Uska area 5 · 2 = 10 aur perimeter 2 · (5 + 2) = 14 hai. Doosra kamra sabse bada mumkin kamra hai. Teesra ek akela 1 by 1 square hai.

## Samasya samjho

Seedhe code par mat koodo. Pehle dheere padho aur sawaal poochho.

> **Note:** Interview me kuch bhi solve karne se pehle bolo ki input kaisa dikhta hai. Yahan sabse zaroori sawaal hai "ek side kitni badi ho sakti hai?"

Statement ko tod kar dekho:

- **Kamra 2 corners se diya gaya hai.** (x1, y1) neeche-baayan corner hai aur (x2, y2) upar-daayan corner.
- **Width aur height corners se aate hain.** Width = x2 − x1 aur height = y2 − y1.
- **Har kamre ke do number.** Pehle area, phir perimeter, ek hi line me.

Hal pata nahi, par dhaancha pata hai:

```
room(x1, y1, x2, y2) -> area, perimeter
```

### Input ke sawaal

- Kitne kamre? **1 se 10^4.**
- Kya koi side 0 ho sakti hai? **Nahi.** x1 < x2 aur y1 < y2, isliye har side kam se kam 1 hai.
- Corner kitna bada ho sakta hai? **10^9 tak.** To ek side 10^9 tak ho sakti hai.

### Output ke sawaal

- Sabse bada area? **10^9 · 10^9 = 10^18.** Iske liye 64-bit type chahiye.
- Sabse bada perimeter? **2 · (10^9 + 10^9) = 4 · 10^9.** Ye bhi 32-bit seema 2147483647 se upar hai.

## Hal tak pahuncho

Chalo kuch kamre haath se karte hain.

**Example 1:** corners (2, 3) aur (7, 5). Width 5, height 2, area 10, perimeter 14.

**Kyun ye example?** Width aur height alag hain, to dono me mix-up turant dikhta hai. Ye itna chhota bhi hai ki kaagaz par bana sako.

**Example 2:** corners (4, 4) aur (5, 5). Width 1, height 1, area 1, perimeter 4.

**Kyun ye example?** Ye sabse chhota kamra hai. Yahan w + h = 2 wala perimeter saaf galat hai: 1 by 1 square ki 4 sides hain, har ek 1 lambi.

**Example 3:** corners (0, 0) aur (46341, 46341). Area 2147488281.

**Kyun ye example?** 46341 pehli side hai jiska square 32-bit `int` me nahi aata (46340 · 46340 = 2147395600 abhi bhi aata hai). Jo program `int` me guna karta hai wo theek yahin toot-ta hai.

**Example 4:** corners (0, 0) aur (10^9, 10^9). Area 10^18, perimeter 4000000000.

**Kyun ye example?** Ye sabse bada kamra hai. Isse pata chalta hai ki dono jawab sach me 64 bit use karte hain.

Observations:

- Har kamre ko wahi 4 number aur wahi 2 formula chahiye.
- Formulas ko sirf width aur height chahiye, corners khud nahi.
- Ye apne khud ke chhote type ki sahi jagah hai: ek rectangle jo khud ko naapna jaanta hai.

### Brute force

Kamre ko 1 by 1 tiles ka grid samjho. Area ke liye tiles ek-ek karke gino. Perimeter ke liye kinaare par ek-ek unit chalo.

```
area = 0
for each column from x1 to x2 - 1:
    for each row from y1 to y2 - 1:
        area = area + 1
perimeter = (x2 - x1) + (y2 - y1) + (x2 - x1) + (y2 - y1)
```

Ye saaf taur par sahi hai, par tile loop w · h baar chalta hai. Sabse bade kamre ke liye ye 10^18 kadam hain. 10^9 kadam per second par bhi isme 30 saal se zyada lagenge.

### Optimal

Tiles mat gino; guna karo. Width w aur height h ke kamre me h rows hain, har row me w tiles, to area w · h hai. Kinaare par 2 sides w lambi aur 2 sides h lambi hain, to perimeter 2 · (w + h) hai. Ab har kamra kuch hi kadam leta hai.

Ab is chapter ka design wala hissa. Hum 4 corners ko ek type `Rect` me rakhte hain aur use methods dete hain: `width()`, `height()`, `area()` aur `perimeter()`. Corners **fields** hain. Naap **methods** hain: wo fields padhte hain aur ek value lautaate hain. Phir main loop problem jaisa padha jaata hai: ek `Rect` banao, uska area poochho, uska perimeter poochho.

- C++ me hum `struct` lete hain. Iske members default se public hote hain, jo data ke ek seedhe bundle ke liye theek hai. Methods `const` hain kyunki wo sirf padhte hain.
- Java me `record` achha baithta hai: `record Rect(long x1, long y1, long x2, long y2)`. Java constructor aur getters khud likh deta hai, aur fields kabhi badal nahi sakte.

> **Note:** C++ `struct` copy karne par chaaron 4 number copy hote hain, to copy badle to original nahi badalta. Java me `Rect b = a;` sirf reference copy karta hai: dono naam ek hi object ki taraf ishaara karte hain. Record share karna safe hai kyunki koi uske fields badal nahi sakta.

Ab lalchane wala galat raasta. Har side `int` me aati hai, to tum corners `int` me rakh kar `long long area = (x2 - x1) * (y2 - y1);` likh sakte ho. **Lekin ye galat jawab deta hai!** Dono factor `int` hain, to guna 32 bit me hota hai aur `long long` tak pahunchne se pehle hi wrap ho jaata hai. Kamre (0, 0)–(46341, 46341) par ye negative number print karta hai. Ilaaj: fields 64-bit rakho (C++ me `long long`, Java me `long`), taaki har guna 64 bit me shuru ho.

> **Note:** `a * b` ka type `a` aur `b` tay karte hain, wo variable nahi jo use leta hai. Fields 64-bit banao, ya ek factor cast karo: C++ me `1LL * w * h`, Java me `(long) w * h`.

## Code likho

Pehle sanity checks:

- Width x2 − x1 hai aur height y2 − y1 (x2 − y1 nahi).
- Perimeter 2 · (w + h) hai, w + h nahi aur 2 · w · h bhi nahi.
- Saare fields 64-bit hain. JavaScript me reference `BigInt` use karta hai, kyunki 10^18 2^53 se bahut upar hai.
- Tez input aur ek output string: 10^4 kamre tak ho sakte hain.

[[code-tabs]]

C++ aur Java ka code line by line ek hi idea hai: ek chhota type aur 4 chhote methods. Python `__init__` wali class use karta hai. C ek seedha `struct` aur 2 functions use karta hai, kyunki C me methods nahi hote.

## Jaancho aur seekho

Chalo code ko 2 kamron, (1, 1)–(4, 3) aur (0, 0)–(5, 5), par chalate hain aur dekhte hain har `Rect` khud ko kaise naapta hai.

[[visual:rect-dry-run]]

**Time complexity (samay):** har kamra O(1), kul O(t). Tile loop har kamre ke liye O(w · h) tha.

**Space complexity:** output ke alawa O(1); har `Rect` loop ke sirf ek chakkar tak jeeta hai.

Dilchasp observations:

- **Type ne code ko problem jaisa bana diya.** `r.area()` batata hai ki wo kya karta hai. `(c - a) * (d - b)` jaisi line nahi batati.
- **Methods formula ko ek jagah rakhte hain.** Perimeter galat ho to use ek hi baar theek karo, `perimeter()` ke andar.
- **Chhote input se bhi bahut bade output aa sakte hain.** Sides `int` me aati hain, par area nahi.

Aam galtiyan:

- 2 `int` values ka guna karke result `long long` me rakhna.
- Perimeter ko w + h ya 2 · w · h likhna.
- Corner ulat dena: x2 − x1 ki jagah x2 − y1.

Is chapter ke related sawaal: `topper-of-the-class` (naam aur marks wala type) aur `closest-point-to-hub` (ek point type jo khud ko compare karna jaanta hai).

Interview follow-ups:

- **Agar corners kisi bhi order me diye ja sakein?** Constructor ke andar w = |x2 − x1| aur h = |y2 − y1| lo. Methods wahi rehte hain.
- **Agar 2 kamron ka overlap bhi chahiye?** Ek method `overlap(other)` jodo: uski width min(x2) − max(x1) hai, ya 0 agar wo negative ho, aur height ke liye bhi yahi.

**Revision card:** `Rect` 4 corners ko 64-bit fields me rakhta hai; area = w · h, perimeter = 2 · (w + h); area 10^18 tak jaata hai.

**Data ko type do aur formulas ko ghar do, to main loop 3 saaf lines ka ho jaata hai.**
