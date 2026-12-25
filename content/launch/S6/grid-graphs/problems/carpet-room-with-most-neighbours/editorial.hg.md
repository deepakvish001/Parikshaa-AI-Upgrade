## Samasya

**Sabse zyada alag neighbour rooms wala colour room dhoondo aur uski pehli tile batao.**

```text
Input   Output
2 3     1 2 3
abb
cbd
```

Teen `b` tiles ek room hain. Wo `a`, `c` aur `d` tile ko chhoota hai, yani 3 neighbours. Kisi aur room ke 2 se zyada nahi.

## Samasya samjho

- Room side se aur ek hi colour se judta hai.
- Ek hi letter do door jagah par ho to do rooms bante hain.
- Lamba saajha border ho tab bhi neighbour ek baar gina jaata hai.

> **Note:** Tie padhne ke kram se tootti hai, isliye rooms ko usi kram me number do jisme milte hain.

## Hal tak pahuncho

### Example 1: ek lamba aur ek chhota border

Rows `aab`, `aab` aur `ccb` lo. `a` room `b` ke saath do sides aur `c` ke saath do sides share karta hai, par uske neighbours sirf 2 hain. `b` room `a` aur `c` ko chhoota hai, wo bhi 2, aur `c` bhi. Sab barabar hain, to pehli tile wala room jeetta hai.

**Kyun ye example?** Rooms ki jagah sides ginne par pehle room ka jawab 4 aata hai, jo galat hai.

### Brute force

Har room ke liye saari tiles scan karke uske bagal ke labels jama karo. Chequered floor par 100000 rooms ke liye ye karib das arab steps hain.

### Optimal

Grid par ek baar flood fill karo aur rooms ko padhne ke kram me number do. Phir har tile par sirf right aur neeche wali tile dekho, taaki har saajhi side ek baar aaye. Number alag hon to dono rooms ko ek doosre ke set me daalo. Aakhir me sabse bade set wala pehla room lo. Set dohraaye border hata deta hai.

## Code likho

Input padho, `busiestRoom` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:carpet-room-with-most-neighbou-run]]

Time complexity O(n · m · log(n · m)) hai aur extra space O(n · m) hai.

Aam galti: ek letter ki saari tiles ko ek room maanna, ya har saajhi side ko naya neighbour ginna.

**Pehle label do, phir borders ek baar chalo.**
