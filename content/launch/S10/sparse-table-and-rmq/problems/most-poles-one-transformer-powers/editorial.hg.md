## Samasya

**Har section me batao ki andar ka ek transformer zyada se zyada kitne poles chala sakta hai.**

```text
Input       Output
5 4         3
3 1 4 2 1   3
1 5         2
2 5         1
4 5
5 5
```

Section 1 se 5 ka jawab 3 hai, kyunki pole 1 aur pole 3 dono uske andar 3 poles chala sakte hain.

## Samasya samjho

- Pole `i` se section me `r - i + 1` poles bache hain.
- Transformer us number aur `a[i]` me se chhote jitne poles chalata hai.

> **Note:** Sabse taakatwar transformer hamesha sabse accha nahi hota, kyunki wo end ke paas ho sakta hai.

## Hal tak pahuncho

### Example 1: end ke paas ek taakatwar transformer

3, 0, 0, 0, 9 lo. Pole 1 par 3 poles chalte hain. Pole 5 ki power 9 hai par wo sirf khud ko chalata hai. Jawab 3 hai.

**Kyun ye example?** Isse dikhta hai ki a ka seedha maximum kaafi kyun nahi.

### Brute force

Section ka har transformer try karo. Lambe sections par 40000 queries me ye 1.6 billion steps hai.

### Optimal

Ek number `k` fix karo. Transformer kam se kam `k` poles tab chalata hai jab `a[i] >= k` ho aur wo `r - k + 1` ya usse pehle khada ho. To `k` tab possible hai jab `l..r-k+1` par `a` ka maximum kam se kam `k` ho. `k` possible hai to har chhota number bhi, isliye `k` par binary search karo. Sparse table har maximum O(1) me deti hai.

## Code likho

Input padho, `mostPoles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:most-poles-one-transformer-pow-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: poore section par `a` ka maximum lekar use section length tak kaat dena.

**Jab value end tak ki doori par depend kare, to jawab guess karo aur range chhoti karo.**
