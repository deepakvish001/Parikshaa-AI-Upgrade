## Samasya

**$D$ ko ek ek row se upar le jao aur har sweep ke baad batao ki cost sabse achhi cost ke kitne paas hai.**

```text
Input       Output
1           0.500000000 0.500000000 0.000000000
2 1 2 1 1   0.500000000 0.500000000 0.000000000
1 1         1.000000000
2 1
```

w = 1 par dono rows ka margin 1 ya zyada hai, isliye P sirf 0.5 hai, aur D = 1 - 0.5 wahi hai.

## Samasya samjho

- $D$ kabhi nahi girta, kyunki har step apni row ki sabse achhi value chunta hai.
- $P$ ek sweep se agle mein badh sakta hai, isliye gap sabse chhota $P$ use karta hai.
- Zero wali row $P$ mein $C_i$ leti hai aur $D$ mein $C_i$ deti hai: wo gap ko kabhi nahi badalti.

> **Note:** Ek number $a_i$ mein $D$ neeche ko khulne wala parabola hai. Uski choti ko allowed interval mein kaatna bilkul sahi hai, kisi step size ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: ek leak row 2, cap 0.1

Shuru mein slope 1 hai, size 4 hai, isliye choti 0.25 par hai. Wo 0.1 par katti hai. Tab $w$ 0.2 hai. $P$ 0.02 + 0.1 guna 0.6 = 0.08 hai, $D$ 0.1 - 0.02 = 0.08 hai. Gap 0 hai.

**Kyun ye example?** Number apni cap par hai, phir bhi jawab sabse achha hai.

### Brute force

Saare dot products ki table lo aur har visit par uski poori line jodo. 1200 rows aur 50 sweeps par plain Python mein ye 72 million products hain.

### Optimal

`w` ko hamesha $w(a)$ ke barabar rakho. Ek visit ko `row @ w`, ek bhaag, do kaat, aur `w += change * row` chahiye. Sweep ke baad ek matrix product saare margins deta hai, aur `a` ka sum minus `w @ w` ka aadha $D$ deta hai.

## Code likho

Input padho, `climb` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K · n · d) hai aur extra space O(n · d) hai.

Aam galti: Saari slopes sweep ke shuru mein nikal kar saare numbers ek saath badalna. Tab milti julti rows sab ek hi taraf dhakka deti hain aur aage nikal jaati hain.

**Doosri problem par chadho, aur wo bata degi ki pehli ko kab rokna hai.**
