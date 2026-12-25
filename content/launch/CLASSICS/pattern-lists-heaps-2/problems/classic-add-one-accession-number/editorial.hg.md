## Samasya

**Linked list me rakhe number me 1 jodo, bada digit pehle hai.**

```text
Input     Output
4         4 2 7 0
4 2 6 9
```

`4 2 6 9` me aakhri gair-9 card par 6 hai. Wo 7 banta hai, aur uske baad wala ek 9, 0 banta hai.

## Samasya samjho

- Har node par ek digit hai, aur head sabse badi place value hai.
- Carry door wale sire se shuru hota hai, par links sirf aage jaate hain.
- Jawab input se lamba tabhi hota hai jab har digit 9 ho.

> **Note:** Number me 100000 digits ho sakte hain, to koi integer type use nahi rakh sakta. Nodes par hi kaam karo.

## Hal tak pahuncho

### Example 1: do cards ke paar jaata carry

`5 1 9 9` lo. Gair-9 cards par 5 aur 1 hain, aur baad wala 1 hai. Use 2 karo, phir uske peeche ke dono 9 ko 0 karo. Result `5 2 0 0` hai.

**Kyun ye example?** Carry do cards se guzarta hai, to sirf ek padosi theek karne se jawab galat hota.

### Brute force

Digits ko text maano, aakhir ke 9 hatao, unse pehle wala digit badhao aur zeros likho. Ye O(n) hai par number ki poori copy chahiye.

### Optimal

1 jodne se number ki sirf poonch badalti hai: aakhir wale 9 zeros bante hain, aur unse theek pehle wala digit ek se badhta hai. Ek hi walk me aakhri gair-9 node ka pointer rakho. Phir us node ko badhao aur uske baad har node ko 0 karo. Aisa node na ho to 0 wala front node banao aur use 1 karo.

## Code likho

Input padho, `addOne` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-add-one-accession-numb-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: naya front node bhool jaana, jisse `9 9` se `0 0` ban jaata hai.

**1 jodne ke liye aakhri gair-9 digit dhoondo; uske baad sab zero.**
