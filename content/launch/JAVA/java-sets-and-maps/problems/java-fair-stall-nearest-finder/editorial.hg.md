## Samasya

**Badalte hue stalls ko kaise rakhen ki kisi bhi point ke sabse paas wala jaldi mile?**

```text
Input           Output
5               chaat
open 10 chaat   kulfi
open 20 kulfi   none
find 15 9
find 20 0
find 40 5
```

Metre 15 par 10 aur 20 wale stalls dono 5 door hain, aur rule chhoti position chunta hai, isliye `chaat` print hota hai. 20 par doori 0 hai. 40 par sabse paas ka stall 20 metre door hai, jo 5 se zyada hai.

## Samasya samjho

- Bhari position par `open` naam badal deta hai; khaali position par `close` kuch nahi karta.
- Doori ki limit `r` sabse paas wala stall chunne ke baad check hoti hai.

> **Note:** agar sabse paas wala stall hi door hai, to baaki sab bhi door hain.

## Hal tak pahuncho

### Example 1: dono taraf ek stall

Stalls 4 aur 11 par hain, aur 9 par khada visitor zyada se zyada 3 chalta hai. `floorEntry(9)` 4 deta hai, doori 5. `ceilingEntry(9)` 11 deta hai, doori 2. Daaya wala strictly zyada paas hai, isliye wahi chuna jaata hai, aur 2 limit 3 ke andar hai.

**Kyun ye example?** dono taraf stall tha, isliye dono ko compare karna pada.

### Brute force

Har `find` par saare khule stalls dekho aur sabse achha rakho. `60000` events par ye lagbhag `900` million steps hain.

### Optimal

`x` ke baayi taraf ke stalls mein se sirf aakhri jeet sakta hai; daayi taraf walon mein sirf pehla. `TreeMap` positions ko sorted rakhta hai, isliye `floorEntry(x)` aur `ceilingEntry(x)` yahi do `O(log n)` mein dete hain. Baaye wale se shuru karo. Daaye par tabhi jao jab baaya ho hi nahi ya daaya **strictly** zyada paas ho, isse tie chhoti position ko milta hai. Phir `r` check karo.

## Code likho

Ek `StallLane` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: `lowerEntry` aur `higherEntry` use karna, jo theek `x` par khada stall kabhi nahi dete.

**floor aur ceiling mein khud wo key shamil hai; lower aur higher mein nahi.**
