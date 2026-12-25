## Samasya

**Log se din ke kram me li gayi alag island lists ginna, jinke padosi zyada se zyada `d` door hon.**

```text
Input     Output
4 2       8
1 3 6 4
```

Chaaron akele islands kahaniyan hain. Paas wale jode `(1,3)`, `(3,4)` aur `(6,4)` hain, aur ek hi triple `(1,3,4)` hai. Jodne par 8 lists milti hain; har list ek hi baar ginte hain, chahe kai dino se bane.

## Samasya samjho

- Kahani log ka kram rakhti hai.
- Alag dino se bani same list ek hi baar ginte hain.
- Sirf kahani ke padosi check hote hain, saare jode nahi.

> **Note:** Chhode gaye dino se fark nahi padta. Sirf chune hue islands compare hote hain.

## Hal tak pahuncho

### Example 1: repeat island wala log

`d = 1` aur log 3, 4, 3 lo. Din 1 ke baad 3 par khatam hone wali 1 kahani hai. Din 2 ke baad 4 par `(4)` aur `(3,4)`, yaani 2. Din 3 par 3 ki value dobara banti hai, 1 plus 1 plus 2 = 4: `(3)`, `(3,3)`, `(4,3)`, `(3,4,3)`. Total 4 plus 2 = 6.

**Kyun ye example?** Isse dikhta hai ki island ki value replace kyun karni hai: `(3)` din 1 par gina ja chuka tha.

### Brute force

Dino ka har chunav banao, padosi check karo, aur island lists set me rakho. `2^n` chunav hain.

### Optimal

`ending[x]` rakho, yaani aakhri island `x` wali alag kahaniyon ki ginti. Aaj `x` ho to `x` par khatam hone wali koi bhi kahani aaj ko aakhri din bana sakti hai, kyunki pehle ka hissa sirf pehle ke din maangta hai. To naya set hai akela `(x)`, aur har purani kahani jo `x` se `d` ke andar khatam hoti hai, usme `x` jod kar. Ye sab alag hain. Isliye `ending[x] = 1 + sum`, range `x − d` se `x + d`. Sorted marks par Fenwick tree sum deta hai, aur total difference se badalta hai.

## Code likho

Input padho, `countTales` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tales-a-sailor-can-tell-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: nayi ginti ko purani me jod dena. Tab kahaniyan nahi, dino ke chunav ginte ho.

**Distinct subsequences me sabse naya occurrence purane sabko replace karta hai.**
