## Samasya

**Har subah listed pumps ki jodiyan aise banao ki hose ki total length sabse kam ho.**

```text
Input       Output
4 2         7
1 2 3       12
1 3 4
1 4 5
2 2 3
4 1 2 3 4
```

Pehli subah 2 aur 3 ke beech ka raasta 1 se hokar jaata hai aur uski length 7 hai. Doosri subah teeno tracks ek-ek pump ko alag karte hain, to har track par ek hose hai.

## Samasya samjho

- Ek subah me `k` junctions hote hain, aur `k` even hai, to koi akela nahi bachta.
- Har jodi apna hose bichati hai, to saajha track har hose ke liye dobara ginta hai.
- Sirf total length print hoti hai, jodiyan nahi.

> **Note:** Sab `k` ka sum chhota hai, par `n · q` nahi: har subah poora tree ghoomna mana hai.

## Hal tak pahuncho

### Example 1: lambe track ke neeche ek fork

Junction 1 se junction 3 tak 100 length ka track hai, aur 3 se do chhote tracks 4 aur 5 tak. Pumps 4, 5, 2 aur 6 par hain, jahan 2 aur 6 junction 1 par latke hain. Lambe track ke neeche do pumps hain. Count even hai, to koi hose use paar nahi karta: 4 ko 5 se aur 2 ko 6 se jodo.

**Kyun ye example?** Laaparwah jodi 4 ko 6 se aur 5 ko 2 se jodti hai aur lamba track do baar bharti hai.

### Brute force

Har pairing try karo aur route lengths jodo. 20 pumps par hi 600000000 se zyada pairings hain, aur ek subah me 30000 pumps ho sakte hain.

### Optimal

Ek track kaato. Ek taraf pumps odd hon to kam se kam ek jodi tootti hai, to kam se kam ek hose guzarta hai. Best pairing me kisi track par do hose ki zaroorat nahi: do jodiyan use karein to partner badalne se wo sirf chhoti hongi. Isliye jawab un tracks ki length ka sum hai jinki ek side odd hai. Track ke neeche ka count sirf pumps aur unke lowest common ancestors par badalta hai. Pumps ko entry time se sort karo, har do padosiyon ka lowest common ancestor jodo, aur `2k` se chhota tree mil gaya. Use aakhri entry se pehli tak chalo, count upar bhejo, aur count odd ho to parent tak ki doori jodo.

## Code likho

Input padho, `leastHose` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pumps-paired-with-least-hose-run]]

Time complexity O((n + Σk) log n) hai aur extra space O(n log n) hai.

Aam galti: walk order me aas-paas wale pumps ki jodi banana. Ye natural lagta hai aur ek lamba track do baar le sakta hai.

**Tree par sabse chhoti matching ke liye sirf har edge ke neeche ki parity poochho.**
