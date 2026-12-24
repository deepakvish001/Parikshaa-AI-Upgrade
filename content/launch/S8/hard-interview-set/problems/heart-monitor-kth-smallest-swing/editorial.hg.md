## Samasya

**Readings ki saari windows me se k-th sabse chhota swing batao.**

```text
Input         Output
4 6           8
72 80 75 90
```

Chaar akeli readings chaar zero deti hain. Phir 5, 8, 8, 15, 15 aur 18 aate hain, to chhatha number 8 hai.

## Samasya samjho

- Window paas paas ki readings ka tukda hai.
- Har window ginti hai, chahe do ka swing barabar ho.
- `k` paanch billion tak ho sakta hai.

> **Note:** Jawab 0 aur sabse badi minus sabse chhoti reading ke beech hai.

## Hal tak pahuncho

### Example 1: teen readings

Readings 2, 9, 4. Windows hain 2, 9, 4, phir 2 9, 9 4, aur 2 9 4. Unke swing 0, 0, 0, 7, 5 aur 7 hain. k = 4 ho to jawab 5 hai.

**Kyun ye example?** Isse dikhta hai ki lambi window ka swing uske andar wali window se kabhi chhota nahi hota.

### Brute force

Har window ka swing banao aur sort karo. 100000 readings par ye paanch billion numbers hain, time aur memory dono se bahar.

### Optimal

Haan ya na wala sawaal poochho: kya kam se kam `k` windows ka swing `x` tak hai? `x` badhne par jawab sirf na se haan hota hai, isliye `x` par binary search karo. Ginne ke liye right end badhao, possible max aur min ke indexes do deques me rakho, aur swing `x` se zyada ho to left end aage karo. Tab yahan `right - left + 1` windows khatam hoti hain. Har index deque me ek baar aata aur ek baar jaata hai.

## Code likho

Input padho, `kthSwing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heart-monitor-kth-smallest-swi-run]]

Time complexity O(n log V), V is the range of readings hai aur extra space O(n) hai.

Aam galti: count 32-bit integer me rakhna, ya kam se kam `k` ki jagah `k` se zyada check karna.

**Bahut saari values me k-th dhoondna ho to value par search karo aur uske neeche wali gino.**
