## Samasya

**`(B, T, D)` array ki har row ko do tareekon se ek level par lao, sirf uske apne numbers se.**

```text
Input            Output
1                -1.3416408 -0.4472136 0.4472136 7.6832816
1 2 4 0.000001   0.0000000 0.0000000 0.0000000 5.0000000
1 1 1 2          0.3651484 0.7302967 1.0954451 2.9211870
0 0 0 5          0.9999999 0.9999999 0.9999999 1.9999999
10 20 30 40
3 3 3 3
```

Row 10, 20, 30, 40 ka mean 25 aur spread 11.18 hai, isliye pehla tareeka -1.34, -0.45, 0.45 aur phir 2 guna 1.34 plus 5 deta hai. Constant row ka sab kuch mean mein chala jaata hai aur sirf shift bachte hain.

## Samasya samjho

- Ek row yaani ek word: koi aur word ya sentence uska result nahi badalta.
- `gain` aur `shift` un `D` jagahon ke hain, rows ke nahi.
- Doosra tareeka `shift` kabhi use nahi karta.

> **Note:** Rows batch par depend nahi karti, isliye wahi code training mein, use mein aur 1 ke batch par bhi chalta hai.

## Hal tak pahuncho

### Example 1: teen numbers ki row

Row 1, 2, 6 lo, gain 1, shift 0 aur bahut chhota eps. Mean 3 hai, dooriyan -2, -1, 3 hain aur variance 14 / 3 = 4.667, jiska root 2.160 hai. Pehla tareeka -0.926, -0.463, 1.389 deta hai. Squares ka average 41 / 3 = 13.667 hai, root 3.697, isliye doosra tareeka 0.271, 0.541, 1.623 deta hai.

**Kyun ye example?** Yahan mean zero nahi hai, isliye dono tareekon ka farq saaf dikhta hai.

### Brute force

Saare sentences aur words par loop chalao aur har row haath se jodo. Sahi hai, par har jod Python khud karta hai.

### Optimal

Mean last axis par lo aur wo axis bacha kar rakho, taaki result ki shape `(B, T, 1)` ho aur wo har row se ek saath ghat sake. Yahi doori ke squares aur `x` ke squares ke saath karo. Har average mein eps jodo, phir root lo. Gain saari rows par phail jaate hain kyunki unka ek hi axis last axis se milta hai.

## Code likho

Input padho, `level_rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B T D) hai aur extra space O(B T D) hai.

Aam galti: eps ko root ke baad jodna. eps 0.000001 ho to pata nahi chalta; variance chhota ya eps bada ho to saare numbers hil jaate hain.

**Har row apne aap level hoti hai: last axis par average lo aur wo axis bacha kar rakho.**
