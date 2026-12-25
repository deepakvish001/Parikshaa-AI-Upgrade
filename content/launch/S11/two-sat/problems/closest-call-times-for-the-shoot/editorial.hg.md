## Samasya

**Har actor ke do call times me se ek chuno, saare bans maano, aur latest minus earliest sabse chhota rakho.**

```text
Input     Output
2 1       2
1 10
4 12
1 1 2 1
```

Time 1 aur 4 saath nahi ja sakte, to 10 aur 12 wala plan spread 2 ke saath jeetta hai.

## Samasya samjho

- Ban choices ke ek jode ko rokta hai, actors ko nahi.
- Chune hue times ke sirf do ends matter karte hain.
- Koi plan hi na ho to jawab -1 hai.

> **Note:** Pehle latest time ko chhota karna kaam nahi karta: sabse patli window bahut baad me shuru ho sakti hai.

## Hal tak pahuncho

### Example 1: aisi window jo pehli nahi hai

Actor A ke times 0 aur 20 hain, actor B ke 9 aur 21. Bans sirf (0, 9) aur (20, 21) ki ijazat dete hain. Sabse pehle khatam hone wali window 0 se 9 hai, spread 9. 20 se 21 wali window baad me aati hai par spread 1 hai.

**Kyun ye example?** Isse dikhta hai ki har earliest end dekhna padta hai, pehli kamyabi par rukna galat hai.

### Brute force

Saare 2^n plans try karo aur har ban check karo. 300 actors ke saath ye namumkin hai.

### Optimal

Times ki ek window fix karo. Uske bahar wala har option us choice se uske ulte tak arrow dekar off hota hai, aur har ban do arrows deta hai. Strongly connected components batate hain ki plan hai ya nahi. Badi window sirf madad karti hai, to saare 2n times sort karo, right end aage badhao, aur jab tak window feasible ho uska spread note karke sabse left time hatao. Zyada se zyada 4n checks lagte hain. Check chalane se pehle dekh lo ki har actor ka kam se kam ek option andar hai.

## Code likho

Input padho, `closestCallTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:closest-call-times-for-the-sho-run]]

Time complexity O(n · (n + m)) hai aur extra space O(n + m) hai.

Aam galti: har ends ke jode ko test karna. Dono ends sirf aage badhte hain, to zyadatar jodon ko test ki zaroorat hi nahi.

**Jab window badhne par feasibility bani rahe, to do pointers kisi bhi checker ke bahar lag sakte hain, 2-SAT ke bhi.**
