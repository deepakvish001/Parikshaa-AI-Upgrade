## Samasya

**Batao har group ko kaunsa court milta hai, ya 0 agar wo ghar jata hai.**

```text
Input      Output
5 2 5      1 2 0 1 2
0 30 0
10 20 0
20 10 5
28 10 10
40 15 0
```

Pehle dono courts bhar jate hain, aur dono minute 35 par phir ready hote hain. Teesra group sirf 5 minute ruk sakta hai, chautha 10, isliye booking sirf chauthe ko milti hai.

## Samasya samjho

- Groups diye gaye order me serve hote hain, wahi aane ka order hai.
- Game khatam hone ke `c` minute baad court ready hota hai.
- Jo group ghar jata hai wo kuch nahi badalta.

> **Note:** Abhi ready courts ke liye niyam "sabse chhota number" hai. Jo ready nahi hain unke liye "sabse pehle ready" hai.

## Hal tak pahuncho

### Example 1: ek court aur ek sabr wala group

Ek court lo, pochha 2 minute. Minute 0 wala group 4 minute khelta hai, to court minute 6 par ready hai. Minute 3 wala group jo 3 minute ruk sakta hai book ho jata hai, aur court phir 6 + uska game + 2 par ready hoga.

**Kyun ye example?** Intezaar theek patience ke barabar hai, jo allowed hai. Isse dikhta hai ki check `<=` hai.

### Brute force

Har court ka ready minute rakho aur har group ke liye sab scan karo. 25000 groups aur 25000 courts par 600 million se zyada steps lagte hain.

### Optimal

Ready courts ko number wale min-heap me rakho aur busy courts ko ready minute, phir number wale min-heap me. Arrivals kabhi peeche nahi jate, to court ready heap me tabhi jata hai jab uska minute nikal chuka ho. Koi court ready na ho to sirf busy heap ka top poochna kaafi hai. Minutes ke liye 64-bit numbers lo.

## Code likho

Input padho, `assignCourts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:badminton-courts-patience-and-run]]

Time complexity O((n + k) log k) hai aur extra space O(n + k) hai.

Aam galti: ready minute wala ek hi heap rakhna, jo sabse der se khaali court de deta hai, sabse chhota number nahi.

**Do alag order wale do sawaal ke liye do heaps chahiye.**
