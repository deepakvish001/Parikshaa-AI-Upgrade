Tumhe 2 values chahiye jinka jod T ho. Value x ke liye uska partner theek `T - x` hona chahiye. Wo partner **complement** hai. To sawaal "kya koi pair hai?" ban jaata hai "kya maine `T - x` pehle dekha hai?", aur hash map iska jawab average me O(1) me deta hai.

```text
seen = empty map             # value -> how many times so far
for each x in a, left to right:
    pairs += seen[T - x]     # 1. look for the partner among earlier values
    seen[x] += 1             # 2. only then add x
```

**Pehle dekhna kyun?** Jis pal tum dekhte ho, map me sirf x se pehle ki values hain. To har pair ek baar milta hai, apne right end se, aur x kabhi khud se pair nahi banata. Agar x pehle daalo aur T = 2x ho, to x apni hi copy paata hai aur ek aisa pair ginta hai jo hai hi nahi.

Map kya rakhta hai, ye sawaal par nirbhar hai:

- **Kya pair hai?** Pichhli values ka ek set kaafi hai.
- **Kaunsi positions?** Har value ko uske **pehle** index se map karo. Use baad wale index se overwrite mat karo, warna "sabse pehla pair" toot jaata hai.
- **Kitne pairs?** Har value ko uski ginti se map karo.

**Hal kiya udaharan 1** is idea ke 2 roop dikhata hai. Meena Jaipur me kapde ki dukaan chalati hai, jisme 6 kurtas aur 6 dupattas hain. Ek customer ke paas har ek ke 1 ke liye theek T rupaye hain. Dono items 2 alag lists se aate hain, to koi khud se pair nahi ban sakta. Har dupatta ka daam map me daalo, phir har kurta ke liye `freq[T - k]` jodo. T = 1000 ke liye combos hain 700 + 300 (2 dupattas 300 ke hain), 450 + 550 (2 kurtas 450 ke hain) aur 900 + 100: 5 combos.

Phir gift bags 1 list se aate hain, `500 250 750 500 300 700 500`, T = 1000 ke saath. Pehle dekhne se 5 pairs milte hain: 500 ki 3 copies 3 pairs banati hain, plus 250 + 750 aur 300 + 700. Pehle daalne se 8 milte hain, kyunki har 500 khud se bhi pair banata hai. T = 1050 par dono kram 1 dete hain, kyunki kisi whole x ke liye 2x = 1050 nahi hota. Bug wahan chhup jaata hai. Sirf T = 2x wala test use pakadta hai.

> **Note:** Complement ka sum se aana zaroori nahi. `a[i] XOR a[j] = t` ke liye x ka partner `x XOR t` hai. Gap ke liye poochho ki kaunsi value theek d door hai. Hamesha poochho: x diya hai, kaunsi exact value use poora karti hai?
