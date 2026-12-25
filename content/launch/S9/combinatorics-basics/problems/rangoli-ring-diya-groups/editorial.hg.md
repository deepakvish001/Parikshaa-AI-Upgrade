## Samasya

**`n` jagah wale ghere par `m` jagahon ke wo set gino jo theek `b` guchhe banate hain.**

```text
Input   Output
4       4
4 2 1   2
4 2 2   12
6 3 2   1
5 5 1
```

4 jagah aur 2 diyon me set {1,2}, {2,3}, {3,4}, {4,1} ek ek guchha hain. Set {1,3} aur {2,4} do guchhe hain.

## Samasya samjho

- `n` jagahon ki ginti hai aur `m` diyon ki.
- `b` maange gaye guchhon ki ginti hai.
- Jagahein numbered hain, to ghume hue set alag gine jaate hain.

> **Note:** Guchha jagah `n` aur `1` ke jod ke paar bhi ja sakta hai.

## Hal tak pahuncho

### Example 1: paanch jagah, do diye, do guchhe

n = 5, m = 2, b = 2 lo. Do diye chhoone nahi chahiye. Jagahon ke 10 jode hain jinme 5 padosi hain, to 5 set me do guchhe hain. Formula deta hai 5/2 · 1 · 2 = 5.

**Kyun ye example?** Ye itna chhota hai ki likh kar check ho jaaye, aur `b` se divide karna dikhata hai.

### Brute force

`m` jagahon ka har set banao aur guchhe gino. Das laakh jagahon me ye nahi ho sakta.

### Optimal

Ek guchhe ko pehla chuno aur yaad rakho wo kahan se shuru hota hai: `n` raaste. Wahan se ghera guchha, gap, guchha, gap padha jaata hai aur gap par khatam hota hai. `b` guchhe ke size positive hain aur jod `m`: `C(m-1, b-1)` tareeke. Gap sizes ka jod `n - m`: `C(n-m-1, b-1)` tareeke. Har set apne `b` guchhon me se har ek ke liye ek baar bana, to modular inverse se `b` se divide karo. Das laakh tak factorials ek baar banao.

## Code likho

Input padho, `countRings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rangoli-ring-diya-groups-run]]

Time complexity O(N + t), N is the largest n hai aur extra space O(N) hai.

Aam galti: seedhi line wala formula lagana, ya poora bhara ghera bhool jaana.

**Gol cheez par ek shuruaat chuno, gino, phir chinhon ki ginti se divide karo.**
