## Samasya

**Kai threads ek sliding time wali page limit kaise share karen ki limit kabhi paar na ho?**

```text
Input    Output
5 10 4   2 4
0 2 4    1 5
5 1 3    1 4
10 3 1   0 4
11 3 1
```

Chaar mein se do 2 page wali requests 5 ke andar fit hoti hain. Time 10 par time 0 wali entries theek ek window purani hain aur nikal jaati hain, to 3 pages ki jagah banti hai.

## Samasya samjho

- Limit kisi bhi hisse par lagti hai, isliye purani requests ek ek karke nikalti hain, sab ek saath nahi.
- Theek `window` purani entry ab ginti mein nahi.
- Safe book kaafi nahi: faisle ko us par ek se zyada call chahiye.

> **Note:** check aur likhne ke beech doosra thread nahi aana chahiye.

## Hal tak pahuncho

### Example 1: do threads, ek page bacha

Limit 4 hai aur book mein 3 pages. Threads A aur B dono 1 maangte hain. A `pages()` padhta hai, 3 dekhta hai aur likhna shuru karta hai. Agar B ab padh sake to wo bhi 3 dekh kar likhta hai, aur book mein 5 ho jaate hain. Poore method par lock ho to B rukta hai, 4 padhta hai aur mana hota hai.

**Kyun ye example?** dekhne aur likhne ke beech ka gap hi limit todta hai.

### Brute force

Har manzoor request rakho aur har call par window wali jodo. Ek thread par faisla sahi hai, par list hamesha badhti hai, aur lock ke bina waise hi tootti hai.

### Optimal

`allow` ko `synchronized` banao. Clock padho, jab tak `now - oldestTime() >= window` aage se hatao, `pages() + pages > limit` ho to mana karo, warna `add`. Har entry ek baar judti aur ek baar hatti hai.

## Code likho

Ek `PageLimiter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) amortized per call hai aur extra space O(limit) hai.

Aam galti: sirf `add` ko lock karna, jisse check bahar reh jaata hai aur kai threads use saath paar kar lete hain.

**Dekhna aur likhna ek hi lock ke andar.**
