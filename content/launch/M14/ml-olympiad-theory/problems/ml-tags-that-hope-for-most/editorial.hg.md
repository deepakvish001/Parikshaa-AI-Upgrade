## Samasya

**Tags ka wo set chuno jiska expected F score, independent tags ke saare outcomes par, sabse bada ho.**

```text
Input           Output
2               0.533333333
2 1             1 1
0.5000 0.4000   0.720000000
2 1             0 0
0.2000 0.1000
```

Do bheje aur dono sahi to score 1, do bheje aur ek sahi to 2/3. 0.2 aur 0.5 ke weight se 0.5333 banta hai, kisi akele tag ya khaali set se zyada.

## Samasya samjho

- Score har gaane ke liye nikalta hai aur phir average hota hai, isliye ye ratio ka mean hai.
- Jo tags nahi bheje wo bhi maayne rakhte hain: wo $Y$ mein judte hain.
- Beta 1 se upar ho to chhoote tags mehnge hain, aur best set bada hota hai.

> **Note:** 0.5 jaisi koi fixed line nahi hai. 0.4 wala tag set mein aayega ya nahi, ye baaki saare chances par tika hai.

## Hal tak pahuncho

### Example 1: ek strong tag aur ek kamzor

Chances 0.9 aur 0.3, beta 1. Sirf pehla bhejo: akela sahi ho to 1 (0.63), dono sahi hon to 2/3 (0.27): 0.81. Dono bhejo: dono sahi par 1 (0.27), theek ek par 2/3 (0.66): 0.71. Isliye ek tag jaata hai. 0.3 ki jagah 0.6 ho to dono bhejna jeetta hai.

**Kyun ye example?** Sum haath se ho jaate hain aur ek hi tarah ki list do alag jawab deti hai.

### Brute force

Saare 2^n sets ko saare 2^n outcomes ke saamne jaancho. Das tags par hi ek million jodiyan hain.

### Optimal

Size `k` ka set lo aur ek bheje gaye tag ko bahar ke zyada likely tag se badlo. Score sirf un outcomes mein badalta hai jahan dono mein se theek ek sahi ho; wahan $Y$ wahi rehta hai aur bheja hua tag hit laata hai, isliye zyada likely tag behtar hai. To sirf top `k` tags bachte hain. Unke liye andar aur bahar ke sahi tags independent ginti hain; dono tables tag by tag banao aur saari jodiyon par $T / (\beta^2 Y + k)$ ka sum lo.

## Code likho

Input padho, `choose_tags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) simple array steps hai aur extra space O(n^2) hai.

Aam galti: Mean ginti ko formula mein daal dena. Paas lagta hai, par lagbhag barabari par galat size chun leta hai.

**Score ratio ho to ratio ka average lo, aur pehle exchange argument se search ko chhota karo.**
