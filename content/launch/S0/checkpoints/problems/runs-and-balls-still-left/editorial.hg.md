## Samasya

**Chase me baaki runs aur bachi hui balls nikaalo.**

```text
Input           Output
160 115 20 90   Runs needed: 45
                Balls left: 30
```

Target 160 hai aur team ke 115 runs hain, to 45 runs chahiye. 20 overs yaani 120 balls, 90 dal chuki hain, to 30 bachi hain.

## Samasya samjho

- Pehle do numbers target aur ab tak ke runs hain.
- Teesra match ke overs ki ginti hai.
- Chautha dali gayi balls ki ginti hai, overs nahi.

> **Note:** Score hamesha target se kam hai, to kam se kam ek run chahiye.

## Hal tak pahuncho

### Example 1: ek chhota match

Maan lo input `40 25 4 20` hai. Team ko 40 minus 25 yaani 15 runs chahiye. Chaar overs 24 balls hain. 20 balls ke baad 4 bachi hain.

**Kyun ye example?** Overs aur balls alag units hain, aur example ek se doosre me badalna dikhata hai.

### Brute force

Score se target tak ek ek gino, aur har dali gayi ball ke liye ek ball ghatao. Numbers chhote hain to ye chalta hai, par do subtraction zyada saaf hain.

### Optimal

Dono jawab poori matra minus use hua hissa hain. Runs ke liye `target - scored`. Balls ke liye pehle `overs * 6` se overs ko balls me badlo, phir `bowled` ghatao. Har result apne variable me rakho aur label ke saath alag line par print karo.

## Code likho

Input padho, `main` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:runs-and-balls-still-left-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: dali gayi balls ko overs se ghata dena. Overs aur balls ek unit nahi hain.

**Ghatane se pehle dono values ko ek unit me lao.**
