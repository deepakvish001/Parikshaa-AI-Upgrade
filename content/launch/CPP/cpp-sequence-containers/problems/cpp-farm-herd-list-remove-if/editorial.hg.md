## Samasya

**Saari halki gaayon ko list se ek hi walk mein kaise hatayein jabki baaki ke iterators chalte rahein?**

```text
Input    Output
4 4      1
50 0     35
20 0     4 1 5
30 1     1 3 4 5
60 0
2 40
3 1 5
1 10 0
4
```

Limit 40 par gaay 2 aur 3 halki hain, par gaay 3 ke ghanti hai, to ek hi bikti hai. Kisaan ka iterator ab bhi gaay 3 par hai aur uska weight 5 badhata hai. Gaay 5 aati hai, aur tags 1, 3, 4, 5 hain.

## Samasya samjho

- Ghanti wali gaay kabhi nahi jaati, chahe kitni bhi halki ho.
- Limit ke barabar weight usse kam nahi hai, to wo gaay rehti hai.
- Sale par print hone wala number bataata hai ki kitni gaay gayin.

> **Note:** `Cow` copy nahi ho sakti, to herd dobara nahi banaya ja sakta.

## Hal tak pahuncho

### Example 1: do halki gaayein saath saath

Weights 8, 3, 2, 9 bina ghanti ke aur limit 5 lo. Walk 8 ko rakhta hai, 3 ko hatata hai, phir 2 ko dekhkar use bhi hatata hai, aur 9 ko rakhta hai. Har node ek baar dekhi jaati hai, hatai gayi node ke theek baad wali bhi.

**Kyun ye example?** apne `erase` wala loop aam taur par padosiyon par hi galti karta hai.

### Brute force

Ek halki gaay erase karo, phir pehli gaay se dobara shuru karo. Safe hai, par aage pachaas hazaar ghanti wali aur peeche pachaas hazaar halki gaayein hon to arbon steps chalte hain.

### Optimal

`list` ke paas `remove_if` hai. Use ek lambda do jo bina ghanti aur limit se halki gaay ke liye true de. Wo list par ek baar chalta hai aur matching nodes ko nikaal kar destroy karta hai. Baaki nodes wahin rehti hain, to unke iterators valid rehte hain. C++17 mein ye kuch return nahi karta, isliye pehle aur baad ka size lo. Haath se likha loop bhi chalta hai: gaay jaaye to `it = herd.erase(it)`, warna `++it`.

## Code likho

Input padho, `sellLight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `it = herd.erase(it)` likhne ke baad `++it` bhi karna, jo agli gaay chhod deta hai aur end ke aage bhi ja sakta hai.

**Hatane ka kaam container ko do; use safe chalna aata hai.**
