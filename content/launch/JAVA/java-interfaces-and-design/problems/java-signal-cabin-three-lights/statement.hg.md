Railway signal `r` seconds `RED` dikhata hai, phir `g` seconds `GREEN`, phir `y` seconds `YELLOW`, phir dobara `RED`, aur aise hi chalta hai. Shuru mein wo `RED` par hai aur poore `r` seconds bache hain. Jis pal kisi colour ka time khatam hota hai, usi pal agla colour apne poore time ke saath dikh raha hota hai.

**Class `Signal` likho**, constructor `Signal(long r, long g, long y, long c)` aur ye methods:

- `void pass(long t)`: `t` seconds beet jaate hain.
- `void hurry()`: ruki hui train button dabati hai. Sirf `GREEN` par jab `c` se zyada seconds bache hon, bacha time `c` ho jaata hai. Warna kuch nahi hota, aur dabana yaad nahi rakha jaata.
- `void fail()`: signal `BLINK` par chala jaata hai aur time beetne par wahi rehta hai.
- `void fix()`: sirf `BLINK` par, signal `RED` par laut aata hai, poore `r` seconds ke saath.
- `String show()`: colour aur bache seconds, jaise `GREEN 7`; `BLINK` par sirf `BLINK`.

Har colour alag bartav karta hai, to chaho to har ek ki apni class banao, ek interface ke peeche.
