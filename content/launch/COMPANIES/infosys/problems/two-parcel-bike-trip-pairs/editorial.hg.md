## Samasya

**Wo jodiyan gino jinka total zyada se zyada `cap` aur farq kam se kam `gap` hai.**

```text
Input       Output
5 10 2      5
7 2 5 3 8
```

Sorted weights 2, 3, 5, 7, 8 hain. Parcel 2 ke saath 5, 7 ya 8 ja sakta hai. Parcel 3 ke saath 5 ya 7. Bhaari walon ka koi saathi nahi, to jawab 5 hai.

## Samasya samjho

- Input ke order ka koi matlab nahi, to sort karna free hai.
- Har jodi ek baar gino: halka parcel fix karo aur sirf uske right dekho.
- Jawab 5 billion ke paas ho sakta hai, jo 32-bit integer me nahi aata.

> **Note:** `gap = 0` ho tab bhi block parcel ke baad se hi shuru hona chahiye.

## Hal tak pahuncho

### Example 1: tight cap

Weights 1, 4, 6, 9 lo, cap 10 aur gap 3. Weight 1 ko kam se kam 4 aur zyada se zyada 9 wala saathi chahiye, to 4, 6 aur 9 teeno chalte hain: 3 jodiyan. Weight 4 ko kam se kam 7 aur zyada se zyada 6 chahiye, to kuch nahi. 6 ke saath bhi yahi. Jawab 3 hai.

**Kyun ye example?** Isse khaali hota block dikhta hai, jisse zero judna chahiye, negative number nahi.

### Brute force

Har jodi test karo. 100000 parcel ke liye ye karib 5 billion tests hain, time limit se bahut bahar.

### Optimal

Weights sort karo. Place `i` wale parcel ka saathi kam se kam `a[i] + gap` aur zyada se zyada `cap − a[i]` hona chahiye. Pehli limit `i` ke saath badhti hai aur doosri ghat-ti hai, to ek pointer sirf right aur doosra sirf left chalta hai. Block ka size jodo, aur zero se kam kabhi nahi.

## Code likho

Input padho, `loadPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-parcel-bike-trip-pairs-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sum wali ginti lekar paas-paas wali jodiyan ghata dena, kyunki kuch paas wali jodiyan pehli ginti me thi hi nahi.

**Jab sorted list me dono limits ek hi taraf chalti hain, to do pointers jodiyan gin lete hain.**
