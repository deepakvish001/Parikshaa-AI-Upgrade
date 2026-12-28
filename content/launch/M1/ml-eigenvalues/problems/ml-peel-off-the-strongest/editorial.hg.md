## Samasya

**Wo step theek karo jo mili hui tune ko table se nikaalta hai, taaki agli tunes sahi aayein.**

```text
Input   Output
1       3.000000000 1.000000000 0.707106781 0.707106781
2 2     1.000000000 0.000000000 0.707106781 -0.707106781
2 1
1 2
```

Pehli layer 3 guna 0.5 hai, yaani har jagah 1.5. Table minus ye layer mein sirf tune (1, -1) bachti hai.

## Samasya samjho

- Kram size se chalta hai, isliye -4, 2 se pehle aata hai.
- `left` har baar number ke square jitna ghatta hai aur kabhi nahi badhta.
- Caller ki table waisi hi rehni chahiye.

> **Note:** Ek layer ki chhoti galti har agli tune mein jaati hai, isliye asli programs check karte hain ki tunes right angle par hain.

## Hal tak pahuncho

### Example 1: diagonal par 5 aur 2 wali table

Pehli tune (1, 0) hai, number 5. Sahi layer ke kone mein 5 hai aur wo 0 aur 2 chhodti hai, isliye agla number 2 hai. Kharab program 1 ghatata hai aur 4 aur 2 chhodta hai: use pehli tune dobara milti hai.

**Kyun ye example?** Yahan length pehle se 1 hai, isliye sirf chhoota hua number dikhta hai.

### Brute force

Table ko poora rakho, aur har round mein pehle mili saari tunes ki parchhai nikaalo. Ye sahi hai, par tunes badhne par har round mehnga hota jaata hai.

### Optimal

Symmetric table apne numbers guna unit tune guna wahi tune palti hui, in sab ka sum hai. Copy se bas wahi layer ghatao. Mili hui tune ke liye table ab 0 deti hai; baaki tunes uske right angle par hain, isliye unke liye kuch nahi badalta.

## Code likho

Input padho, `strongest_tunes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k n^2) for each round hai aur extra space O(n^2) hai.

Aam galti: Sirf wahi theek karna jo ek test dikhata hai. Number 1 ho to chhoota hua factor chhup jaata hai, aur tune ek hi microphone par ho to length chhup jaati hai.

**Layer hai number guna unit arrow guna unit arrow, aur teeno usme hone chahiye.**
