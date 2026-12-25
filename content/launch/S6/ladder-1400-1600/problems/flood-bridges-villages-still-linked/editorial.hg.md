## Samasya

**Har water level ke liye gino kitne places abhi town tak pahunch sakte hain.**

```text
Input     Output
5 4       5 4 2 1
1 5
1 3
2 3
1 2
1 2 3 5
```

Sabse neeche pul 5, 3, 3 aur 2 hain. Level 2 par inme teen upar hain, to town ke saath count 4 hai.

## Samasya samjho

- Pul tab doobta hai jab uski height level ke barabar ya kam ho, to barabar bhi doobna hai.
- Har gaon se town tak ek hi raasta hai.
- Town hamesha gina jaata hai, to koi jawab 1 se kam nahi.

> **Note:** Parent ke number chhote hain, to ek seedha loop town se neeche values le ja sakta hai.

## Hal tak pahuncho

### Example 1: chain me upar ek neecha pul

Ek line lo jiske pul 8, 3 aur 9 height ke hain. Teeno gaon ko sabse neecha pul 8, 3 aur 3 dikhta hai. Level 4 par sirf 8 paani se upar hai, to jawab 2 hai, chahe aakhri pul ooncha ho.

**Kyun ye example?** Isse dikhta hai ki ooncha pul bekaar hai agar pehle wala doob chuka ho.

### Brute force

Har level ke liye saare places par dobara chalo. 40000 places aur 40000 levels me 1.6 billion checks.

### Optimal

Gaon tabhi juda hai jab raaste ka sabse neecha pul `w` se upar ho. Isliye `low[i] = min(low[p[i]], h[i])` ek baar nikalo. Values sort karo. Level `w` ke liye binary search batata hai kitni `w` ke barabar ya kam hain. Baaki judey hain, plus town.

## Code likho

Input padho, `linkedVillages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flood-bridges-villages-still-l-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: har gaon ka sirf aakhri pul dekhna, ya height `w` wale pul ko khula maanna.

**Har node ko ek number bana do, phir sawaal sirf ginti ban jaate hain.**
