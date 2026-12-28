## Samasya

**Inputs ko chhote trained doors wali frozen layers se guzaaro, aur batao kitna hissa train hota hai aur output kitna hila.**

```text
Input          Output
1              0.400000000 3.000000000
2 1 2          2.500000000 -1.000000000
1              0.000000000 0.000000000
1.000 0.000
0.000 1.000
0.000 -1.000
1.000 1.000
0.500
-1.000
1.000 3.000
-1.000 0.000
```

Layer (1, 3) ko (1, 2) mein badalti hai. Door usse 3 banata hai, phir (1.5, -3), aur use jod deta hai: (2.5, -1). Doosra input (0, 0) ban jaata hai aur door ke paas kaam karne ko kuch nahi.

## Samasya samjho

- Door `h` padhta hai, apni hi layer ka taaza output.
- Outputs negative ho sakte hain, kyunki sum ke baad relu nahi hai.
- Drift do poore runs ki tulna hai, ek door aur uske input ki nahi.

> **Note:** `d` 768 aur `k` 16 ho to ek door mein lagbhag 25,000 numbers hain, jabki yahan ek frozen matrix mein 590,000 honge.

## Hal tak pahuncho

### Example 1: ek number, do layers

Dono layers mein W = 1 aur b = 0 hai; pehle door mein D = 1, U = 1, doosre mein U = 0. Input 2 se 2 + 2 = 4 banta hai aur 4 hi rehta hai. Frozen network 2 deta hai. Drift 2 hai, jabki aakhri door ne kuch nahi kiya.

**Kyun ye example?** Isse dikhta hai ki shuru mein hua badlaav baad ki saari layers se guzarta hai.

### Brute force

Har input ko akele saadhe sums se saari layers mein le jao, do baar. Ye sahi hai, par bahut inputs hon to Python ke loops bahut time lete hain.

### Optimal

Saare inputs ko ek matrix ki rows rakho. Rows ke liye product palat jaata hai: `x @ W.T + b`. Frozen step ko apna naam do, door use padhe aur result usi mein jode. Ek doosri copy chalao jo sirf frozen steps use kare. Raste mein numbers gino aur ant mein sabse bada absolute farq lo.

## Code likho

Input padho, `through_layers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · L · d · (d + k)) hai aur extra space O(n · d) hai.

Aam galti: Sirf door ka result aage bhejna. Tab `U` mein zeros wala naya door network ki saari seekh mita dega.

**Door signal mein jodta hai, use kabhi badalta nahi, isliye bina train hua door na hone ke barabar hai.**
