## Samasya

**Padosiyon ke XOR se shades ki row wapas banao, sabse chhota total aur phir sabse chhota pehla shade.**

```text
Input   Output
4       5 0 0 0
5 0 0
```

Notes 5, 0, 0 hain. Row 0 se shuru ho to 0, 5, 5, 5 banti hai. Chaar me se teen values me bit 0 aur bit 2 hain, to unhe palatna faayde ka hai, aur row 5, 0, 0, 0 ho jaati hai.

## Samasya samjho

- Note `d[i]` batata hai ki shade `i + 1`, shade `i` se kaise alag hai.
- Isliye ek hi chunav, pehla shade, poori row tay karta hai.
- Ek dot ho to koi note nahi aur jawab 0 hai.

> **Note:** Ek hi number se do baar XOR karo to value wapas milti hai, isi se ek pass me row banti hai.

## Hal tak pahuncho

### Example 1: teen dots, do notes

Notes 6 aur 3 lo. 0 se shuru karke row 0, 6, 5 hai. Bit 0 teen me se ek value me hai, to chhod do. Bit 1 bhi ek me hai, to chhod do. Bit 2 do me hai, to pehle shade me lagao. 4 se XOR karne par 4, 2, 1 milta hai.

**Kyun ye example?** Sirf ek bit aadhe ka nishaan paar karta hai, to dikhta hai ki bits alag alag tay hote hain.

### Brute force

Agli power of two tak har pehla shade try karo. Bade notes ke saath ye 70000 dots ki kareeb ek billion rows hain, bahut slow.

### Optimal

Maano `p[0] = 0` aur `p[i] = p[i-1] ^ d[i-1]`. Har row pehle shade `x` ke liye `p[i] ^ x` hai. Total bits ka jod hai, aur `x` ka bit b sirf bit b badalta hai. Agar `p` ki `ones` values me bit hai, to chhodne ki keemat `ones` copies aur lagane ki `n − ones` hai. Tabhi lagao jab `2·ones > n` ho. Barabari me chhod do, taaki pehla shade chhota rahe.

## Code likho

Input padho, `restoreRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rangoli-shades-from-neighbour-run]]

Time complexity O(30 n) hai aur extra space O(n) hai.

Aam galti: theek aadhe par bit lagana, jisse total nahi ghatta par pehla shade badh jaata hai.

**Jab ek chhupi shuruaat sab kuch tay kare, to uske bits ek ek karke chuno.**
