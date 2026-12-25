## Samasya

**Saare kaam khatam karne ka sabse kam time batao jab kaam sirf apne pehle wale kaamon ke baad shuru ho sakta hai.**

```text
Input     Output
4 4       8
3 2 4 1
1 2
1 3
2 4
3 4
```

Kaam 1 minute 0 se 3 tak chalta hai. Phir kaam 2 aur 3 saath saath minute 5 aur 7 tak chalte hain. Kaam 4 ko dono chahiye, to wo 7 par shuru hokar 8 par khatam hota hai.

## Samasya samjho

- Rule `a b` kaam `a` se kaam `b` tak ka ek teer hai.
- Jin kaamon ke beech koi chain nahi, wo ek saath chalte hain.
- Teeron ka circle ho to `-1`.

> **Note:** Jawab kaamon ki sabse bhaari chain hai, jahan chain ka weight uske times ka jod hai, kaamon ki ginti nahi.

## Hal tak pahuncho

### Example 1: do kaam ek teesre ko rokte hain

Times 6, 2 aur 3 lo, rules `1 3` aur `2 3`. Kaam 1 aur 2, 6 aur 2 par khatam hote hain. Kaam 3, 6 par shuru hokar 9 par khatam hota hai, to jawab 9 hai.

**Kyun ye example?** Pehle wale do kaamon me dheema wala start tay karta hai.

### Brute force

Sab rules par finish time baar baar aage badhao jab tak kuch na badle. 100000 kaamon ki chain me karib 100000 rounds aur har round me 100000 rules, jo bahut slow hai.

### Optimal

Har kaam ke liye gino ki kitne rules use rokte hain. Zero wale kaam queue me daalo. Ek kaam lo, uska finish uske start aur time ka jod rakho, aur baad wale har kaam ka start update karo. Unki ginti ghatao aur zero hone par queue me daalo. n se kam kaam nikle to circle hai.

## Code likho

Input padho, `readyTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:annual-day-jobs-shortest-time-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: circle check bhool jaana aur phir bhi best finish print kar dena.

**Intezaar wale rules aur bahut helpers matlab topological order me longest path.**
