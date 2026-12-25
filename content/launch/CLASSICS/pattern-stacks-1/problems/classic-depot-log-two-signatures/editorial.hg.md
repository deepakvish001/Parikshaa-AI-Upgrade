## Samasya

**Kam se kam kitne marks daalein ki har `(` apne `))` se band ho.**

```text
Input   Output
(()))   1
```

Do buses bahar jaati hain. Agle do marks ek pair banakar doosri trip band karte hain. Ek `)` akela bachta hai, to ek aur `)` daalte hain aur pehli trip band hoti hai. Jawab 1 hai.

## Samasya samjho

- Wapsi theek do `)` hai jinke beech kuch nahi.
- Pair hamesha sabse nayi khuli trip ko band karta hai.
- Aakhir me khuli bachi har trip 2 marks leti hai.

> **Note:** Dono sign chipke hone chahiye. Sirf ye ginna ki har `(` ko aage kahin do `)` milein, kaafi nahi.

## Hal tak pahuncho

### Example 1: do sign ke beech me nikli ek bus

`()())` lo. Ek bus nikalti hai. Agla mark `)` hai par uske baad `(` hai, to yahan `)` daalo aur trip band karo. Phir ek bus nikalti hai aur `))` use band karta hai. Ek mark daala gaya.

**Kyun ye example?** Yahan marks ka total galat andaza deta hai, kyunki do sign ke beech ek nayi bus khadi hai.

### Brute force

Har mark se pehle har insertion aazmao aur khuli trips ki har ginti ka sabse sasta cost rakho. 100000 marks par ye karib 10^10 steps hai, bahut slow.

### Optimal

Jo kami hai use turant theek karo. Har `(` push karo. `)` par agla mark bhi `)` ho to use lo, warna ek daalo. Sabse nayi trip pop karo, koi khuli na ho to `(` daalo. Aakhir me har bachi trip ke do jodo. Stack ki jagah counter bhi chalega.

## Code likho

Input padho, `fewestMarks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-depot-log-two-signatur-run]]

Time complexity O(n) hai aur extra space O(1) with a counter, O(n) with a stack hai.

Aam galti: sirf baaki `)` ki ginti rakhna, jisse ek bus ke do sign alag alag reh jaate hain.

**`))` ko ek closing bracket maano, aur jo aadha gayab hai uski keemat do.**
