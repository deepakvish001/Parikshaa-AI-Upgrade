## Samasya

**Ek pin wale har node ko, aage wale bhi, kaise hataayein aur free karein?**

```text
Input       Output
5 2         3 2
7 3 7 7 9   0 2
7 4         2 5
```

Pin 7 jagah 1, 3 aur 4 par hai, isliye teen parcels jaate hain aur do bachte hain. Pin 4 kisi se match nahi karta. Bache tags 2 aur 5 hain.

## Samasya samjho

- Har query pichhli queries ke baad bachi chain par chalti hai.
- `head` address se pass hota hai, kyunki pehla pointer khud badal sakta hai.
- Har hataya gaya node theek ek baar free hona chahiye.

> **Note:** hataane ke baad wahi link naye node par jaata hai, aur wo bhi match ho sakta hai.

## Hal tak pahuncho

### Example 1: shuru mein lagaataar do match

Pins 6, 6, 2 lo aur 6 band karo. `link` head pointer hai aur uska node match karta hai, to head ab doosre node ko point karta hai aur pehla free hota hai. `link` hila nahi, aur uska node phir match karta hai, to wo bhi aise hi hatta hai. Ab node ka pin 2 hai, to `link` uske `next` par jaata hai, jo `NULL` hai.

**Kyun ye example?** isme head wala case aur dono match karne wale padosi dikhte hain.

### Brute force

Har pin ke liye bachne wale nodes array mein copy karo aur saare links dobara banao. Time utna hi hai, par extra memory aur zyada code lagta hai.

### Optimal

`link` mein us pointer ka address rakho jo current node tak jaata hai: pehle khud `head`, baad mein aakhri bache node ka `next` field. Node match kare to uska `next` `*link` mein rakho, node free karo aur gino. Warna `link` ko uske `next` ke address par set karo. Ek hi loop head, beech aur tail sambhal leta hai.

## Code likho

Input padho, `strike` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: hataane ke baad aage badh jaana, jisse abhi abhi us jagah aaya node chhoot jaata hai.

**Pichhle node ko nahi, link ko badlo, phir pehla node special nahi rehta.**
