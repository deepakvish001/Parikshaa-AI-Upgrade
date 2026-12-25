## Samasya

**Route A ka wo pehla halt batao jis par route B bhi aata hai, ya 0.**

```text
Input           Output
1               3
7 1 7
2 3 4 5 6 4 3
```

Route A 1, 2, 3, 4, 5, 6 aur phir 4 hai, to wo halt 4 se circle me ghusta hai. Route B 7, 3, 4 hai, wo bhi halt 4 se ghusta hai. Circle se pehle A ko teen step aur B ko do step lagte hain, to A pehle ek step chalta hai. Phir dono halt 3 par milte hain.

## Samasya samjho

- `nxt[h]` halt `h` ka ek hi agla halt hai, aur `0` sadak khatam karta hai.
- Jab do routes mil jaate hain, to hamesha saath rehte hain.
- Jawab route A ke order me pehla shared halt hai, ye tab matter karta hai jab routes alag halts se circle me ghusen.

> **Note:** Dono walks ya to `0` par khatam hoti hain ya ek circle me, aur kuch nahi.

## Hal tak pahuncho

### Example 1: ek hi circle par do routes

Halts 1 se 6 lo jahan 1 se 3 aur 2 se 4 jaate hain, aur 3, 4, 5, 6 ka circle 3, 4, 5, 6, 3 hai. Route A 1 se shuru hokar 3 se ghusta hai. Route B 2 se shuru hokar 4 se ghusta hai. Circle same hai, to halts shared hain, aur A ke liye pehla 3 hai.

**Kyun ye example?** Entries alag hain, phir bhi routes poora circle share karte hain. Jo solution sirf entries compare karta hai wo yahan fail hota hai.

### Brute force

Route B ke saare halts ek set me likho, phir route A par chalo jab tak ek mil na jaaye. Ye tez hai, par n halts tak ki memory chahiye. Har halt ke liye route B dobara chalne par karib n guna n steps lagte hain.

### Optimal

Pehle slow aur fast pointer se har route ki circle entry nikaalo. Sirf ek route me circle ho to kuch shared nahi. Entries same hon, ya dono 0 hon, to har route ke entry tak ke steps gino, lambe route ko difference jitna aage karo, aur dono ko barabar hone tak chalao. Entries alag hon to A ki entry se circle chalo. B ki entry mile to jawab A ki entry hai, warna 0.

## Code likho

Input padho, `firstShared` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-first-shared-halt-of-r-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: jab routes pehle hi mil chuke hon tab entry lautana. Doosri galti, do entries alag hon to 0 lautana.

**Loop se sawaal teen cases me batt jaata hai, aur har case me sirf pointers lagte hain.**
