## Samasya

**Teeno boards ke baad chalu lamps gino.**

```text
Input      Output
2          3
12 2 3 4   10
10 1 5 5
```

`n` = 12 aur boards 2, 3, 4 par do boards ke baad lamps 2, 4, 8 aur 10 chalu hain. Teesra board 4 aur 8 bujhata hai aur 12 jalata hai.

## Samasya samjho

- Boards ka order matter karta hai, kyunki doosra sirf lamps bujhata hai.
- `n` `10^12` tak hai, to lamps ko ek ek nahi dekh sakte.
- Jawab ke liye 64 bits chahiye.

> **Note:** Lamp ki aakhri haalat sirf is par depend karti hai ki teeno me se kaun use divide karta hai.

## Hal tak pahuncho

### Example 1: overlap wale boards

`n` = 12, `a` = 1, `b` = 4, `c` = 6 lo. Do boards ke baad 9 lamps chalu hain: 4, 8 aur 12 ke alawa sab. Teesra board 6 aur 12 ko flip karta hai. Lamp 6 bujhta hai aur lamp 12 jalta hai, to 9 lamps chalu rehte hain.

**Kyun ye example?** Isme teesre board ka ek lamp bujhta hai aur ek jalta hai.

### Brute force

Har lamp par teeno niyam lagao. Ek sawaal me `10^12` steps tak lag sakte hain.

### Optimal

Do boards ke baad chalu lamps `n//a - n//L(a,b)` hain, jahan `L` least common multiple hai. Teesra board `n//c` lamps flip karta hai. Jo pehle se chalu the wo `a` aur `c` ke multiple hain par `b` ke nahi: `n//L(a,c) - n//L(a,b,c)`. Wo pehli ginti se nikalte hain aur doosri me bhi nahi aane chahiye, to unhe do baar ghatao.

## Code likho

Input padho, `lampsOn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-lamps-three-switch-boar-run]]

Time complexity O(log(max(a, b, c))) for one question hai aur extra space O(1) hai.

Aam galti: least common multiple ki jagah `a * b` lagana.

**Numbers ko shartein dekh kar hisson me baanto, phir har hissa division se gino.**
