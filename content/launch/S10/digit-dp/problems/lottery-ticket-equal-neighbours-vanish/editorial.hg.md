## Samasya

**lo se hi tak wo numbers gino jinke digits barabar padosi baar baar mitane par gayab ho jaate hain.**

```text
Input   Output
50      17
1300
```

55 se 99 ke do-digit tickets 5 dete hain. 1300 tak ke chaar digit wale 12 aur dete hain, to jawab 17 hai.

## Samasya samjho

- Mitane ka kram bachi hui cheez nahi badalta.
- Stack batata hai kya bacha: top ke barabar digit use hata deta hai, warna wo push hota hai.
- Sirf even lambai wale gayab ho sakte hain.

> **Note:** 1500 digits par range list karne ke liye bahut badi hai.

## Hal tak pahuncho

### Example 1: 1302 par walk

Bound 1302 lo. Pehle digit par 1 se chhota shuruaati digit hota hi nahi. 1 ke baad doosri jagah par 0, 1 ya 2 chuno. 1 chunne se cancel hota hai aur height 0 bachti hai, baaki push hote hain aur height 2 hoti hai. Phir sirf height tay karti hai ki kitni endings gayab hoti hain.

**Kyun ye example?** Isse dikhta hai ki stack ke andar ki cheez sirf us ek digit ke liye matter karti hai jo cancel karta hai.

### Brute force

Har number ko stack se check karo. Bade bounds par ye kabhi khatam nahi hota.

### Optimal

`g[r][h]` height h wale stack se r digits me khatam karne ke tareeke hain. h = 0 se saare 10 digits push hote hain. h > 0 se ek digit pop karta hai aur nau push. Is table me karib L² entries hain. Phir bound par chalo aur uska asli stack rakho. Har jagah chhota digit ya to top hai, jisse height h-1 hoti hai, ya push hai, jisse h+1. Chhoti lambaiyan jodo, jahan pehle digit ke 9 choices hain.

## Code likho

Input padho, `countVanishing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-ticket-equal-neighbour-run]]

Time complexity O(L^2 + 10 · L), L is the number of digits of hi hai aur extra space O(L^2) hai.

Aam galti: poore stack ko DP state banana, ya bhoolna ki khali stack par das digits chalte hain.

**Jab stack ke saare andar ke digits ek jaisa bartav karein, to sirf height rakho.**
