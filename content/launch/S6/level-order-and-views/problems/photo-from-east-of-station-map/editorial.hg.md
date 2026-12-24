## Samasya

**Map ki har row ka aakhri station do.**

```text
Input               Output
8                   1 3 4 6
1 2 3 5 4 -1 -1 6
```

Row 0 me 1. Row 1 me 2 aur 3, to 3 dikhta hai. Row 2 me 5 aur 4, to 4. Row 3 me sirf 6.

## Samasya samjho

- Har number ek station hai, aur `-1` yaani us side line nahi.
- Row matlab barabar stops door wale saare stations.
- Jawab me utne numbers hote hain jitni rows.

> **Note:** Neeche ki row me dikhne wala station map ke left hisse ka ho sakta hai, jab right hissa chhota ho.

## Hal tak pahuncho

### Example 1: lambi left side aur chhoti right side

`3 6 9 2` lo. Rows hain 3, phir 6 9, phir 2. Painter ko 3, phir 9, phir 2 dikhta hai. Station 2 left branch ke neeche hai, phir bhi uske east me kuch nahi.

**Kyun ye example?** Isse dikhta hai ki sirf right line pakadne se jawab galat aata hai.

### Brute force

Har station ki row aur uska left-right turns wala raasta likho. Har row ko raaste se sort karo aur aakhri lo. Kaam karta hai, par gehre map par raaste lambe ho jaate hain.

### Optimal

Abhi wali row ko west se east kram me list me rakho. Uska aakhri item painter ko dikhta hai. Agli row banane ke liye har station ka pehle left child, phir right child jodo. Kram west se east hi rehta hai. Agli row khaali ho to ruk jao.

## Code likho

Input padho, `eastView` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:photo-from-east-of-station-map-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: junction se sirf right child par chalte jaana. Right side chhoti ho to ye jaldi ruk jaata hai.

**Side view yaani har level ka ek node: level ka pehla ya aakhri.**
