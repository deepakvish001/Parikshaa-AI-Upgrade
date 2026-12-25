## Samasya

**Gino ki poori raqam pens aur erasers par kitne tareekon se kharch ho sakti hai.**

```text
Input     Output
20 5 10   3
```

20 rupaye, 5 ke pens aur 10 ke erasers ke saath pen ginti 0, 2 aur 4 par 20, 10 aur 0 bachte hain, jo sab 10 se divide hote hain. To 3 tareeke hain.

## Samasya samjho

- `m` wo paisa hai jo poora kharch hona hai.
- `p` pen ka daam hai aur `e` eraser ka.
- Pens ki ginti chunte hi tareeka tay ho jaata hai.

> **Note:** Kisi ek cheez ka zero lena allowed hai.

## Hal tak pahuncho

### Example 1: pandrah rupaye

`m = 15`, `p = 3` aur `e = 6` lo. 0 pens par 15 bachta hai, jo 6 ka multiple nahi. 1 pen par 12 bachta hai, ye chalta hai. 2 pens par 9, nahi chalta. 3 par 6 chalta hai. 4 par 3 nahi. 5 par 0 chalta hai. To 3 tareeke.

**Kyun ye example?** Kuch pen ginti chalti hain aur kuch nahi, aur aakhri me saara paisa pens par jaata hai.

### Brute force

Pens ki har ginti ke saath erasers ki har ginti aazmao aur jo jodiyan `m` ki hain unhe gino. Sahi hai, par `m` 1000 hone par lagbhag das lakh jodiyan banti hain.

### Optimal

Pens ki ginti chun lene ke baad erasers me koi choice nahi bachti: unka daam theek bacha hua paisa hona chahiye. To pens ko 0 se `m // p` tak chalao, `left = m - pens * p` nikaalo, aur `left % e` 0 ho to gino. Ek loop kaafi hai.

## Code likho

Input padho, `countWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pens-and-erasers-spend-exactly-run]]

Time complexity O(m/p) hai aur extra space O(1) hai.

Aam galti: loop ko ek step pehle rok dena, jisse saara paisa pens par wala case chhoot jaata hai. 1 pen se shuru karne par sirf erasers wala case chhootta hai.

**Ek choice tay karo aur dekho baaki divide hota hai ya nahi.**
