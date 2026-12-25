## Samasya

**`d` minute ke break ka wo start chuno jisse sabse zyada customers ko `p` lagataar khule minute milein.**

```text
Input     Output
4 20 5    3 4
0 8 4
6 14 4
10 20 6
3 9 6
```

Kharab starts 0 se 3, 6 se 9, 10 se 15 aur 0 se 8 hain. Minute 4 sirf aakhri range me hai, to 3 customers serve hote hain.

## Samasya samjho

- Customer ka khula samay break se pehle wale aur baad wale hisse me bat jaata hai.
- Dono hisse jud-te nahi; kisi ek ko akele `p` tak pahunchna hoga.
- `t` `T - d` tak ja sakta hai, jo karib `10^9` hai.

> **Note:** Har minute try karna namumkin hai, par jawab sirf kuch points par badalta hai.

## Hal tak pahuncho

### Example 1: chhote din me do customers

`T` = 10, `d` = 2, customers (0, 6, 4) aur (4, 10, 4) lo. Pehla `6 - 4 - 2 < t < 4` me kharab hai, yani `t` 1 se 3. Doosra `t` 5 se 7 me kharab hai. Start 0 dono me nahi, to jawab 2 0 hai.

**Kyun ye example?** Isse dikhta hai ki har customer ek mana range deta hai aur ranges ke beech ki jagah achhe starts hain.

### Brute force

Har `t` try karke har customer check karo. `T` `10^9` tak aur 25000 customers par ye karib `2.5·10^13` checks hain.

### Optimal

Customer serve hota hai agar `t ≥ l + p` ya `t + d + p ≤ r`. To wo theek `r - p - d < t < l + p` par chhoot-ta hai. Har range ko `0 .. T - d` tak kaato. Kisi point par ranges ki ginti sirf kisi range ke khatam hone ke turant baad ghat-ti hai, to `t = 0` aur un points ko dekhna kaafi hai. Starts aur ends sort karo aur do pointers chalao.

## Code likho

Input padho, `bestBreak` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:forge-cleaning-break-serve-mos-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: break se pehle aur baad ke khule minute jod dena, ya `t` ke liye sirf windows ke siron ko try karna.

**Poochho ek item ke liye kaun si choices fail hoti hain; phir gino har choice par kitni failures hain.**
