## Samasya

**Aise lots chuno jo paise me `M` aur table me `S` ke andar rahein aur profit sabse zyada ho.**

```text
Input    Output
4 5 5    90
4 2 70
2 3 40
3 2 50
1 4 60
```

Lot 2 aur 3 dono limits theek theek use karte hain aur 90 kamate hain. Zyada profit wali jodi 1 aur 4 table par fit nahi hoti.

## Samasya samjho

- Har lot ek baar khareeda jaata hai ya bilkul nahi.
- Paisa aur area alag alag check hote hain.
- Bacha paisa ya bachi jagah kuch nahi kamati.

> **Note:** Do alag limits matlab state me do alag numbers. Limits chhoti hain, har ek zyada se zyada 100.

## Hal tak pahuncho

### Example 1: ek sasta par chauda lot

Limits 4 paisa aur 4 khaane. Lots (1, 4, 6), (2, 2, 5) aur (2, 2, 4) hain. Pehla akela 6 deta hai aur table bhar deta hai. Baaki dono milkar 4 ke hain, 4 khaane lete hain aur 9 dete hain. Jawab 9.

**Kyun ye example?** Sabse bade akele profit wala lot table rok deta hai, isliye greedy fail hota hai.

### Brute force

Lots ka har set try karo aur dono limits check karo. 100 lots ke 2^100 sets hote hain.

### Optimal

`best[money][room]` utne paise aur khaano tak ka sabse bada profit hai. Naya lot, cost `c`, area `a`, profit `g`, ya to chhodo, ya lo, jo `best[money - c][room - a] + g` deta hai. `money` ko `M` se `c` tak aur `room` ko `S` se `a` tak ulta chalao, taaki padhi gayi har value pichhle lots ki ho. Kaam zyada se zyada 100 × 100 × 100 hai.

## Code likho

Input padho, `bestStock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-stall-money-and-table-run]]

Time complexity O(n · M · S) hai aur extra space O(M · S) hai.

Aam galti: cost aur area jod kar ek limit `M + S` lagana. Tab paisa `M` se upar ja sakta hai aur sum phir bhi fit ho.

**Har limit ke liye table ka ek dimension.**
