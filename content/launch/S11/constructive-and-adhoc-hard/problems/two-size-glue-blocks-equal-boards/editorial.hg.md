## Samasya

**Aisi jobs se, jo ek board ko 1 cm aur doosre ko 2 cm deti hain, kam se kam jobs me saare boards barabar karo.**

```text
Input   Output
1       3 2
3       1 3 1
2 7 3   3 1 2
```

Aakhri length 7 hai, kamiyan 5, 0 aur 4 hain, aur unka jod 9 theek teen jobs maangta hai.

## Samasya samjho

- Ek job kul 3 cm jodti hai, to aakhri length `T` se jobs ki ginti tay hoti hai.
- Job ke dono boards alag hote hain.
- Line `i j k` matlab `k` ek jaisi jobs.

> **Note:** `M` 32 bits se bahut bada ho sakta hai, isliye plan ko group karna padta hai.

## Hal tak pahuncho

### Example 1: do boards

1 aur 3 cm ke boards. T = 3 par kami 2 hai, 3 se nahi katti. T = 5 par kamiyan 4 aur 2 hain: do jobs. Board 1 ko do bade tukde aur board 2 ko do chhote tukde milte hain.

**Kyun ye example?** Isse dikhta hai ki sabse lambi length aksar kaafi nahi hoti.

### Brute force

Har aakhri length aur jobs ka har kram try karo. Ye bahut tez badhta hai.

### Optimal

`d = T − a` aur `m = Σd/3` ke saath, board i `y` bade aur `d − 2y` chhote tukde leta hai. Wo `d − y ≤ m` jobs me hai, to `y`, `max(0, d − m)` aur `d/2` ke beech hai, aur saare y ka jod m hona chahiye. Ye tab mumkin hai jab `ceil(d/2) ≤ m`, odd d ki ginti m tak ho, aur `Σmax(0, d − m) ≤ m`. Do seedhi conditions par binary search karo aur kuch kadam badho. Chhoti line ko aakhri board se shuru hone wali badi line se jodo. Sirf ek board khud par chadh sakta hai, aur wo zyada se zyada m jobs me hai, to partner badalne ko uske bina wali jobs kaafi hain.

## Code likho

Input padho, `equalBoards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-size-glue-blocks-equal-boa-run]]

Time complexity O(n log A) hai aur extra space O(n) hai.

Aam galti: 3 se katne wali pehli length le lena, ya board ko khud ke saath juda chhod dena.

**Pehle wo ginti nikaalo jo mumkin hai, phir socho ki kaun kiske saath jude.**
