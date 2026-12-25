## Samasya

**Row ka sabse bada sum batao jab tum kisi bhi `k` ya kisi bhi `m` padosi values ke sign palat sakte ho.**

```text
Input                          Output
12 4 8                         51
-5 3 9 -8 2 -7 4 6 1 5 -3 -2
```

`k = 4` aur `m = 8` ka common factor 4 hai. Saari classes saath palatne par sirf aakhri class odd rehti hai, jiska sabse chhota baat 2 hai, to jawab 55 minus 4 hai.

## Samasya samjho

- Move sirf sign badalta hai, wazan kabhi nahi.
- `a[i] > 0` matlab baat left par, `a[i] < 0` matlab right par.
- Sum saare wazan ke total se zyada nahi ho sakta.

> **Note:** Limit `k + m <= n` dandon ko saath kaam karne ki poori jagah deti hai.

## Hal tak pahuncho

### Example 1: lambai 2 aur 4 ke do dande

6 slot lo: `-3 4 -5 -6 7 8`, lambai 2 aur 4. Yahan g 2 hai. Slot 0, 2, 4 me -3, -5, 7 hain, yaani do negatives, even. Slot 1, 3, 5 me 4, -6, 8 hain, ek negative, odd. Parity waisi rakhne ka kharch 2 guna 4 hai. Dono palatne par pehli class odd hoti hai aur kharch 2 guna 3 hai. To jawab 33 minus 6, yaani 27.

**Kyun ye example?** Dono choices ki keemat hai, isliye dono compare karne padte hain.

### Brute force

Moves se jitne sign set ban sakte hain sab khojo aur best sum rakho. Wo karib 2 ki power n ho sakte hain, 100000 slot par namumkin.

### Optimal

Danda k slot i par aur phir slot i+1 par ghumane se sirf slot i aur i+k palatte hain. Isi tarah m se slot i aur i+m. Aise jodon ko Euclid method ki tarah milao to jodi i aur i+g ban jaati hai. Ek danda doosre se ban sakta hai, isliye moves lambai g ke dande jaisi hain. Lambai g ka move har class i mod g se ek slot leta hai. To negatives ki parity saari classes me saath palatti hai, ya kisi me nahi. Is niyam ke andar har sign pattern mumkin hai. Dono choices try karo: jo class odd reh jaye wo apne sabse chhote wazan ka do guna khoti hai.

## Code likho

Input padho, `bestReading` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-bar-lengths-beam-stones-run]]

Time complexity O(n) hai aur extra space O(1) beyond the input hai.

Aam galti: `k` aur `m` ko alag-alag solve karke behtar wala lena.

**Do lambaiyon ke block palatna unke gcd ke block palatna hai, aur classes ki parity hi bachti hai.**
