## Samasya

**Lagatar wazan wale saare baat do palde par sabse kam farq se rakho, aur batao kaun kahan gaya.**

```text
Input   Output
9 1     1
        LRRLRRRLL
```

Total 45 hai, to palde barabar nahi ho sakte. Baat 1, 4, 8 aur 9 se 22 banta hai, saamne 23.

## Samasya samjho

- Baat theek `s` se `s+n-1` tak ke poore numbers hain.
- Koi baat palde ke bahar nahi reh sakta.
- Letter `i` baat `s+i-1` ka hai.

> **Note:** Total even ho tab bhi palde hamesha barabar nahi ho sakte.

## Hal tak pahuncho

### Example 1: bhaari baat aur odd ginti

n = 3 aur s = 10 lo, to baat 10, 11 aur 12 hain aur total 33. Akela baat zyada se zyada 12 ka hai, aur baaki do 21 ke. To farq 9 hai. Ek taraf aur baat bhejne se ye aur kharab hota hai.

**Kyun ye example?** Isse dikhta hai ki bhaari baat ho to har palde par baat ki ginti hi jawab tay karti hai.

### Brute force

Har baat ke liye dono palde try karo aur best rakho. Ye 2^n tareeke hain, 12 baat ke liye theek aur 100000 ke liye namumkin.

### Optimal

Bhaari baat me dono palde par ginti lagbhag barabar chahiye, to baayen palde ko k = n//2 baat do. Lagatar run se k baat sabse halke k se sabse bhaari k tak har total bana sakte hain, kyunki ek baat ek-ek kadam upar ja sakta hai. To baayen palde ka best total sabka aadha hai, ya agar wo bhi na pahunche to k sabse bhaari. Banane ke liye k sabse halkon se shuru karo. Jab tak bacha hua kaafi ho, sabse bhaari chune hue baat ko n-k jagah upar uthao, phir ek baat ko remainder jitna.

## Code likho

Input padho, `splitStones` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stone-row-two-pans-balance-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Total ki parity dekhkar maan lena ki jawab 0 ya 1 hi hoga.

**Ek value banane se pehle wo poori range dhoondo jo group bana sakta hai.**
