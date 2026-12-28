## Samasya

**Har penalty ko un rows par naapo jo uske model ne nahi dekhi, phir wo sabse badi penalty lo jo best jitni hi achhi ho.**

```text
Input     Output
1         1.125000000 2.259765625 2.039062500
4 1 2 3   2.000000000 1.125000000 14.000000000
0
2
0
2
0 4 1 3
1 1 2 2
2 30 14
```

Penalty 2 ka mean sabse chhota hai, 1.125, aur standard error 1.125. Level 2.25 hai, isliye mean 2.039 wali 14 chuni jaati hai aur mean 2.26 wali 30 nahi.

## Samasya samjho

- Folds ka average seedha hai: chhota fold bade jitna hi ginta hai.
- Centre karne ke averages sirf seekhne wali rows se aate hain.
- Penalties kisi bhi kram mein hain, isliye sabse badi value dhoondho, aakhri jagah nahi.

> **Note:** Standard error khud ek mota number hai, kyunki folds ki seekhne wali rows zyadatar ek hi hain. Ye rule ek achhi aadat hai, proof nahi.

## Hal tak pahuncho

### Example 1: teen folds

Fold errors 2, 4 aur 6. Mean 4 hai. -2, 0 aur 2 ke squares ka sum 8 hai, aur 8 / 2 = 4 ka root 2. Standard error 2 / √3 = 1.155 hai, isliye level 5.155.

**Kyun ye example?** Isme dono roots alag dikhte hain: K − 1 spread ke andar, √K uske neeche.

### Brute force

Fold aur penalty ke 5,000 jodon mein har ek ke liye equations phir se banao aur solve karo. 60 clues aur bahut rows par lagbhag wahi kaam 500 baar hota hai.

### Optimal

Ek fold ke andar sirf penalty badalti hai. Seekhne wali rows ko centre karo, `X^T X` ko sizes `s` wali directions `V` mein todo, aur `V^T X^T y` ke har hisse ko `s + λ` se divide karo. `V` ke saath ek product saari penalties ke weights deta hai, ek aur product chhupi rows ke saare guess. Baaki kaam K rows aur L columns ki table ka hai.

## Code likho

Input padho, `pick_penalty` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K · (n d^2 + d^3 + n d L)) hai aur extra space O(n (d + L)) hai.

Aam galti: Todne se pehle poori table ko centre kar dena. Tab chhupi rows bhi model banane mein madad karti hain, aur error wo nahi rehta jo naye mahinon par milega.

**Pehle chhupao, phir seekho, aur barabar walon mein simple model rakho.**
