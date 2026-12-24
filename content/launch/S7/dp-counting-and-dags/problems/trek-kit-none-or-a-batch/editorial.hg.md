## Samasya

**Theek w wazan wale loads gino jab har kism chhodi jaaye ya lo se hi baar li jaaye.**

```text
Input   Output
2 4     2
1 2 3
2 1 2
```

Kism 1 ka wazan 1 hai aur uske 0, 2 ya 3 pieces ho sakte hain. Kism 2 ka wazan 2 hai, 0, 1 ya 2 pieces. Wazan 4 banta hai 2 plus 2, ya 0 plus 4.

## Samasya samjho

- Load bas har kism ke pieces ki ginti hai.
- Zero pieces hamesha allowed hai; `lo` 2 ho to 1 piece allowed nahi.
- Same wazan wali kismein bhi alag kismein hain.

> **Note:** Niyam me ek ched hai: kuch nahi, phir `lo` tak kuch nahi. "Kuch mat lo" ko block se alag sambhalo.

## Hal tak pahuncho

### Example 1: ched wali ek kism

Sirf khaali load se shuru karo. 2 wazan wali kism jodo, 2 se 3 pieces. Wazan 0 par "kuch mat lo" wala 1 load rehta hai. Wazan 4 aur 6 me se har ek ko 1 load milta hai. Wazan 2 par 0 hi rehta hai, kyunki ek piece allowed nahi.

**Kyun ye example?** Isse lo ke neeche wala ched aur hi ke baad wali rok dono dikhte hain.

### Brute force

Har kism ke liye zero aur phir har allowed piece ginti try karo. 100 kismon me choices gunaa hoti jaati hain, to ye kabhi khatam nahi hota.

### Optimal

Kismein ek-ek karke jodo. `s` wazan wali kism ke liye `x` par nayi ginti, `x` ki purani ginti plus `k`, `lo` se `hi` tak, ke liye `x - k*s` ki purani ginti hai. Ye jagahein `s` ke faasle par hain, to `run[x] = old[x] + run[x - s]` banao. Block `run[x - lo*s] - run[x - (hi+1)*s]` hai, jahan negative index 0 hai. Tab har kism wazano par ek-do pass ki hai.

## Code likho

Input padho, `countLoads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trek-kit-none-or-a-batch-run]]

Time complexity O(n · w) hai aur extra space O(w) hai.

Aam galti: door wale sire par `hi*s` lagana, jisse exactly `hi` pieces wala load chhoot jaata hai.

**Barabar faasle wale terms ka block do stepped prefix sums ka farak hai.**
