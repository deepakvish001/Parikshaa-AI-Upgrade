## Samasya

**n lambai ke kinare ko dhakne wale 1 cm aur 2 cm tukdon ke order gino.**

```text
Input   Output
6       13
```

6 cm ke liye lambai 1 se 6 tak ginti 1, 2, 3, 5, 8, 13 banti hai, to jawab 13 hai.

## Samasya samjho

- Sirf lambaiyon ka order maayne rakhta hai, dabbe se kaunsa tukda uthaya wo nahi.
- `1 2` aur `2 1` do alag tareeke hain.
- Ginti bahut tez badhti hai, isliye use modulo `1000000007` lete hain.

> **Note:** Ye dynamic programming ki pehli seedhi hai: recursion, phir table, phir do variables.

## Hal tak pahuncho

### Example 1: 4 cm ka kinara

Lambai 1 ka 1 tareeka aur lambai 2 ke 2 tareeke hain. Lambai 3 ya to 2 cm ke baad 1 cm tukde par khatam hoti hai (2 tareeke), ya 1 cm ke baad 2 cm par (1 tareeka), to 3. Lambai 4 = 3 + 2 = 5.

**Kyun ye example?** Har naya number sirf apne se pehle ke do numbers se banta hai.

### Brute force

Har jagah dono tukde try karo. Wahi bachi hui lambai baar-baar solve hoti hai, isliye har step par calls lagbhag dugni hoti hain. 100000 cm ke liye ye kabhi khatam nahi hoga.

### Optimal

Aakhri tukda dekho. Agar wo 1 cm ka hai to baaki lambai `i - 1` ka koi bhi tareeka hai. Agar 2 cm ka hai to baaki lambai `i - 2` ka. Ye dono group alag hain, isliye jod do. Chhoti lambai se badi ki taraf jao aur sirf pichhle do jawab yaad rakho.

## Code likho

Input padho, `laceWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lace-strip-two-piece-ways-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: modulo sirf aakhir me lena. Numbers usse bahut pehle overflow ho jaate hain.

**Poochho ki aakhri tukda kya tha, aur jawab chhote jawabon me toot jaata hai.**
