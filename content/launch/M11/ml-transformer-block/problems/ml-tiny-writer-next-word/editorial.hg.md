## Samasya

**Weights ki seedhi list se chhota GPT phir se banao aur text ke baad ke scores aur sabse achhe agle shabd do.**

```text
Input                                                                                                                                                                             Output
1                                                                                                                                                                                 -0.999998 0.999998 0.000000
3 2 2 1 1 1                                                                                                                                                                       1 0.665240 2 0.244729
1 0 0 1 1 1 0 0 0 2 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 1 0 0
2 2 0 1
```

Khaali block ke saath sirf do tables ka asar hai: aakhri shabd (0, 3) banta hai, saaf hokar lagbhag (-1, 1), aur shabd 1 se sabse achha milta hai.

## Samasya samjho

- `flat` mein $Vd + Cd + L(12d^2 + 13d) + 2d$ numbers hain; reader kahin aur ruke to galat hai.
- `C` ye tay karta hai ki model kitna padhta hai, ye nahi ki text kitna lamba ho sakta hai.
- `k` sirf list badalta hai, chances kabhi nahi.

> **Note:** GPT-2 ka dhaancha yahi hai: uske chhote model mein 12 blocks, 12 heads aur har shabd ke 768 numbers hain. Tumhare model se farq sirf sizes aur training ka hai.

## Hal tak pahuncho

### Example 1: zyada lamba text

Maan lo `C` 3 hai aur text 7, 4, 4, 9, 2. Model 4, 9, 2 ko jagah 0, 1, 2 par padhta hai. Jawab 2 ke baad ka hai, isliye jagah 2 ki row hi word table se milti hai.

**Kyun ye example?** Isme aage se katna aur jagahon ke naye number dikhte hain.

### Brute force

Har shabd ke har number ko seedhe loops se aage le jao. Ye sahi hai, par 32 numbers aur 4 blocks wale model ko ek hi text ke liye millions of steps lagte hain.

### Optimal

Shape lene wale reader se weights kholo. Phir shape `(n, d)` ki ek table `x` rakho. Attention ke liye `3d` columns ke teen hisse karo, har ek ko `(heads, n, d / heads)` banao, baad ke shabd minus infinity se chhupao, softmax lo, heads jodo aur add karo. Feed-forward hissa bhi aise hi jodo. Ant mein sirf aakhri row saaf hoti hai aur `E` se milti hai. Negative logits par stable sort barabar shabdon ka kram rakhta hai.

## Code likho

Input padho, `next_words` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L (n^2 d + n d^2)) for one text hai aur extra space O(heads n^2 + n d) hai.

Aam galti: `d / heads` ke root ki jagah `d` ke root se divide karna. Ek head ho to sab sahi dikhta hai.

**Ek table andar jaati hai, har hissa usme jodta hai, aur uski aakhri row shabd chunti hai.**
