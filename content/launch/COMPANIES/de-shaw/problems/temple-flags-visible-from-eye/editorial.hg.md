## Samasya

**Diye khambe se wo jhande gino jo aankh se aur pehle ke saare jhandon se ooche hain, jabki heights badalti rehti hain.**

```text
Input             Output
8 3               3
5 2 6 3 6 9 1 4   2
2 2 1
1 3 1
2 1 5
```

Khambe 2 se aankh 1 par 2, phir 6, phir 9 dikhta hai. Khambe 3 ke girne ke baad, khambe 1 se aankh 5 par khambe 5 wala 6 aur 9 dikhta hai, to jawab 3 aur 2 hain.

## Samasya samjho

- Sirf khambe `l` se aage ke jhande matlab rakhte hain.
- Aankh ya pehle wale jhande ke barabar wala chhupa rehta hai.
- Type 1 event ek height ko hamesha ke liye badalta hai.

> **Note:** Har sawaal ka apna start aur apni aankh height hai, to kuch bhi ek baar taiyaar karke nahi rakh sakte.

## Hal tak pahuncho

### Example 1: ek ooncha jhanda poora block chhupa deta hai

Heights 9, 1, 2, 3 lo aur khambe 1 se aankh 0 ke saath poocho: sirf 9 dikhta hai. Khambe 2 se aankh 0 ke saath: 1, 2, 3 teeno dikhte hain, to jawab 3.

**Kyun ye example?** Wahi block alag start ke liye bilkul alag ginti deta hai, isliye har range ke liye sirf ek ginti rakhna kaafi nahi.

### Brute force

Har sawaal par khambe `l` se end tak chalo. Limits par ye 20 billion steps tak ho jaata hai.

### Optimal

Segment tree me har block ka sabse ooncha jhanda aur `seen` rakho, yaani height 0 se andar kitne dikhte hain. Aankh `e` se block gino: agar uska sabse ooncha `e` se upar nahi to 0. Agar left half ka sabse ooncha `e` se upar nahi to right half me jao. Warna left me jao, aur right half `seen[node] - seen[left]` deta hai, kyunki wo pehle hi sirf left ke top se chhupa hai. To ek hi raasta chalta hai, O(log n). Do bachchon ko jodne me bhi yahi walk lagta hai. Sawaal `l` se `n` tak ko O(log n) blocks me leta hai, left se right, aur har block ke top tak aankh upar karta hai.

## Code likho

Input padho, `countSeen` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-flags-visible-from-eye-run]]

Time complexity O((n + q) log² n) hai aur extra space O(n) hai.

Aam galti: dono halves ki ginti seedhe jod dena, ya bhool jaana ki right half left par depend karta hai.

**Right half ka jawab difference me rakho, aur recursion ka ek side gayab ho jaata hai.**
