## Samasya

**Stretches ulte aur khisakte hain; kisi stretch ke roshan boards gino.**

```text
Input       Output
5 8         3
3 1 4 1 5   1
3 1 5       2
1 1 5       3
3 1 5       4
3 2 5
2 1 1 4
3 1 5
1 2 4
3 1 5
```

Poora ulta karne par sabse lamba board aage aa jaata hai, to count 3 se 1 ho jaata hai.

## Samasya samjho

- Roshan matlab naya strict maximum, poochhe stretch ki shuruaat se.
- `l` se pehle ke boards matter nahi karte.
- Reversal aur move badalte hain ki kaunsa board pehle aata hai.

> **Note:** Jude tukde ka count dono counts ka jod nahi hota.

## Hal tak pahuncho

### Example 1: do tukde jodna

Left tukda 2 5 aur right tukda 3 4 8 6 lo. Left me 2 aur 5 dikhte hain. Right akela 3, 4 aur 8 dikhata hai, par 5 wale board ke baad sirf 8. Juda count 3 hai.

**Kyun ye example?** Right hisse ke apne count ka kuch hissa left maximum chhupa deta hai.

### Brute force

Har sawaal par stretch scan karo, moves ke alawa karib 3 · 10^8 steps.

### Optimal

Implicit treap me har node apna maximum aur left aur right se roshan count rakhta hai. lit(t, h) matlab height h ke board ke baad subtree t ka roshan count. t ka maximum h ya kam ho to 0. Left child me h se upar board ho to jawab lit(left, h) plus node count minus left child count hai, kyunki left child ke baad wala hissa h par nirbhar nahi. Warna left chhodo, node jaancho aur right jao. Ye ek hi raasta hai. Node dobara banta hai: left count, plus node, plus lit(right, left maximum aur node me bada). Doosri disha iska mirror hai, aur reversal dono ko swap karta hai.

## Code likho

Input padho, `litBoards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lamp-lit-boards-in-moving-rack-run]]

Time complexity O(n + q log^2 n) hai aur extra space O(n) hai.

Aam galti: count nikalne ke liye dono children me jaana, jisse join linear ho jaata hai.

**Jab aggregate jod se na bane, use threshold wala sawaal banao, aur jo hissa threshold se nahi badalta use dobara use karo.**
