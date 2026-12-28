## Samasya

**False words nikaalo, loss naapo, aur dono tables ko uske slope par ek step neeche le jao.**

```text
Input         Output
1             1.386294
3 2 1 1 1 1   1.000000 -2.000000
1 1 2         1.000000 1.000000
0 0           2.000000 2.000000
1 1           1.000000 0.000000
2 2           0.000000 4.000000
1 0           2.000000 0.000000
0 4
2 0
0 2 0.3
```

Dono scores 0 hain, isliye har hisse ka kharch ln 2 hai aur slope ka size aadha. Centre ko 0.5 · (2, 0) - 0.5 · (0, 4) = (1, -2) milta hai.

## Samasya samjho

- `A` aur `C` do tables hain: word ka ek vector centre ki tarah hai aur doosra padosi ki tarah.
- Jodiyon ka mean har slope ko $n$ se divide karta hai.
- Chhoda hua false word $k - 1$ doosre chhodta hai; mean phir bhi sirf $n$ se divide karta hai.

> **Note:** Har jodi ke liye saare $V$ words ko score karna poora softmax hota. Thode se false words usi disha ka sasta signal dete hain.

## Hal tak pahuncho

### Example 1: ek number ka vector

Centre 2, near 1, ek false word 0.5, rate 1. Scores 2 aur 1 hain, sigmoids 0.881 aur 0.731. Slopes -0.119 aur 0.731 hain. Centre ka gradient -0.119 · 1 + 0.731 · 0.5 = 0.246 hai, isliye wo 1.754 par jaata hai. Near word 0.238 upar jaata hai, false wala 1.462 neeche.

**Kyun ye example?** False word ka slope bada hai, isliye wo sabse zyada hilta hai: galti us cheez se zyada zor lagati hai jo lagbhag sahi hai.

### Brute force

Har draw ke liye shares shuru se jodo, phir $d$ numbers par loop. 50,000 draws aur 1000 words par gradient se pehle hi 50 million tak jod hain.

### Optimal

Saare draws ko running sums mein ek saath dhoondho. Near aur false words ko $k + 1$ columns ki ek table mein rakho, near wale ka sign -1. $x$ = sign · score lo to har kharch $\ln(1 + e^{x})$ hai, jo `np.logaddexp(0, x)` surakshit nikaalta hai, aur har slope sign · $\sigma(x)$ hai. Jahan word chhoda gaya wahan 0 se multiply karo. Rows ko `np.add.at` se jama karo, aur tabhi dono tables ko hilao.

## Code likho

Input padho, `one_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(V + n · k · (log V + d)) hai aur extra space O(V · d + n · k · d) hai.

Aam galti: `C[words] -= ...` likhna. Batch mein ek word das baar aaye to uske nau gradients bina kisi error ke gayab ho jaate hain.

**Ek ko kheencho, kuch ko dhakelo, aur repeat ko judne do.**
