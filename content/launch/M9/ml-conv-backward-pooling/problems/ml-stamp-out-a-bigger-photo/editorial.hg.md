## Samasya

**Aisi layer banao jo sarakte stencil ki disha ulti kare, uska asar nahi: chhote sketch se diye gaye size ki photo tak.**

```text
Input         Output
2             8.00 15.00 20.00
1 1 1 2 1 2   impossible
1 2 0 1 1 3
2 5
3 4
1 1 2 1 2 1
1 1 0 0 2 1
6
7
1
1
```

Stencil do jagah khada hota hai. 2 photo ke bahar ek zero ko 2 · 3 deta hai, jo kho jaata hai, aur pixel 0 ko 2 · 4 = 8. 5 se 15 aur 20 milte hain.

## Samasya samjho

- `v` wala rule kehta hai ki `y`, `A` ke transpose matrix aur `x` ka guna hai.
- Padding kaatna ban jaata hai: jo zeros par gira, wo phenk diya jaata hai.
- Kadam 2 ya zyada ho to kai photo sizes ka sketch size ek hi hota hai.

> **Note:** `y` wo photo nahi hai jisse sketch bana tha. Ye wahi kaam hai jo convolution ka gradient karta hai, bas aage jaane wali layer ki tarah.

## Hal tak pahuncho

### Example 1: ek row, stencil 1 2 1, kadam 2

Sketch 3 5, zeros nahi. Pehla number jagah 0 se 2 par 3 6 3 deta hai, doosra jagah 2 se 4 par 5 10 5. Jagah 2 ko dono milte hain: 3 6 8 10 5. 6 pixels ki photo ka sketch size bhi yahi hai, isliye size 6 ho to peeche ek 0 aata hai.

**Kyun ye example?** Isme ek overlap hai jo judta hai aur ek pixel jahan koi stamp nahi pahunchta.

### Brute force

Har photo pixel ke liye sketch ki saari jagahon se poochho ki kya unhone use padha tha. Ye pixels ki ginti guna sketch ka size hai.

### Optimal

Pehle size ke formula ko `H` aur `W` se milao. Phir aisi sheet lo jisme zeros abhi bhi aas paas hain. Har stencil jagah `(e, f)` ke liye ek matrix product se channels milao aur poora result stride ke saath jodo. Ant mein photo kaat lo.

## Code likho

Input padho, `way_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(kh · kw · C · B · H · W) hai aur extra space O(B · (HB + 2ph) · (WB + 2pw)) hai.

Aam galti: Kaatne ke baad bachi rows ko zeros se bharna. Padding ho to stamps unme sach mein pahunchte hain.

**Wapasi ka raasta har number ko theek unhi jagahon par deta hai jahan se wo padha gaya tha, unhi weights ke saath.**
