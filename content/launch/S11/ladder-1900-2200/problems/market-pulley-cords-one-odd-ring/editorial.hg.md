## Samasya

**Sabse badi total wali cords chuno taaki har group me zyada se zyada ek ring ho, aur wo odd ho.**

```text
Input   Output
4 5     30
1 2 9
2 3 8
3 4 7
4 1 7
1 3 6
```

Offers 9, 8 aur 7 tree ki tarah liye jaate hain. Agla 7 ek 4 wali ring band karta, isliye chhoda jaata hai. 6 stall 1 aur 3 ko jodkar 3 wali ring banata hai, to liya jaata hai. Total 30 hai.

## Samasya samjho

- Ring wale group me cords ki ginti stalls ke barabar hoti hai.
- Bina ring wale group me cords stalls se ek kam hoti hain.
- Ek jodi ke beech do cords 2 wali ring hain.

> **Note:** Jis group ki ring ban chuki hai wo bina ring wale group se jud kar abhi bhi bada ho sakta hai.

## Hal tak pahuncho

### Example 1: diagonal wala square

4 stalls aur cords 1-2 (5), 2-3 (5), 3-4 (5), 4-1 (5) aur 2-4 (1) lo. Pehli teen ek path banati hain. Chauthi 4 wali ring banati, to skip. Diagonal 2-4 3 wali ring band karta hai, to rakhte hain. Total 16 hai.

**Kyun ye example?** Greedy ek mehngi cord chhodta hai aur baad me sasti leta hai, sirf parity ki wajah se.

### Brute force

Offers ke saare sets try karo aur har group check karo. 30000 offers ke saath ye namumkin hai.

### Optimal

Allowed sets forests jaise behave karte hain: ye matroid banate hain, isliye offers ko sabse ameer se lekar jo allowed rahe use rakhne se best total milta hai. Cord test karne ke liye disjoint set union rakho jo har stall ki root ke hisaab se colour parity aur ring ka flag rakhe. Ek hi group ke andar cord tabhi allowed hai jab abhi ring nahi hai aur dono siron ki parity same hai, jisse ring odd banti hai. Do groups ke beech wo tab tak allowed hai jab tak dono me ring na ho.

## Code likho

Input padho, `bestCords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:market-pulley-cords-one-odd-ri-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: sirf spanning forest banana, ya parity check bhool kar koi bhi ring le lena.

**Jab allowed sets matroid hon, to sort karke greedy lo.**
