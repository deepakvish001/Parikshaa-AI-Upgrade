## Samasya

**Wo cadets gino jinhe haath se set karne par baaki kaam commands se ho jaye.**

```text
Input     Output
4 10      2 1
3 3 3 3
4 1 9 3
```

Chahiye hue badlav modulo 10 me 1, 8, 6, 0 hain. Inka total 5 hai aur weighted total 5. Cadet `i` tab chalta hai jab `5·i` ka aakhri digit 5 ho, yani odd `i`.

## Samasya samjho

- Command dobara chala sakte ho, aur `m` baar chalana kuch nahi badalta.
- Haath wala badlav aur commands kisi bhi order me ho sakte hain.
- Jawab me ginti aur sabse chhoti position hai.

> **Note:** Wo cheezein dhoondo jinhe command chhedta hi nahi. Phir check karo ki wo kaafi bhi hain, sirf zaroori nahi.

## Hal tak pahuncho

### Example 1: ek galat cadet

4 cadets, m = 7, sab 0 par, aur b = 0 0 3 0 lo. Total 3 hai aur weighted total 9, yani modulo 7 me 2. Position i ko 3i = 2 modulo 7 chahiye, aur sirf i = 3 ye karta hai. To sirf cadet 3 chalta hai.

**Kyun ye example?** Sirf ek cadet alag hai, to jawab wahi cadet hona chahiye, aur dono total usi ki taraf ishara karte hain.

### Brute force

Har cadet aur har mark try karo, aur row left se theek karo. Ye n² · m steps hain, 50000 cadets aur ek billion ke paas wale m par namumkin.

### Optimal

Command total me 1 − 2 + 1 = 0 jodta hai, aur weighted total me (j−1) − 2j + (j+1) = 0. Row ko left se theek karne par dikhta hai ki b − a ke dono total modulo m 0 hon to aakhri do cadets bhi theek ho jaate hain. Position i par d ka haath wala badlav d aur i·d jodta hai, to d total S ke barabar hai, aur i·S modulo m weighted total W ke barabar hona chahiye. Har i check karo.

## Code likho

Input padho, `countCadets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parade-drill-with-one-hand-fix-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: W ko S se divide karna. Kisi bhi m ke liye aksar inverse hota hi nahi, aur kai positions chal sakti hain.

**Move simulate karne se pehle poochho ki wo kya badal hi nahi sakta.**
