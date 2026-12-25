## Samasya

**Sirf `reduce` se batao ki kitne stamps bache aur kitni sales refuse hui.**

```text
Input             Output
1                 10 1
10 4 -3 -9 5 -2
```

Drawer 10, 7, phir 7 hi rehta hai kyunki 9 zyada hai, phir 12 aur 10. Theek ek sale refuse hui.

## Samasya samjho

- Positive number stamps add karta hai, negative bechne ko kehta hai.
- Refuse hui sale sirf refusals ki ginti badalti hai.

> **Note:** register mein na length hai na index, isliye `reduce` hi ek raasta hai.

## Hal tak pahuncho

### Example 1: ek chhota drawer

2 stamps aur moves `-5`, `3`, `-5` lo. First value `[2, 0]` hai. 5 bechna zyada hai, to step `[2, 1]` return karta hai. 3 add karke `[5, 1]` banta hai. 5 bechna poore stock ke barabar hai, isliye allowed hai aur `[0, 1]` milta hai.

**Kyun ye example?** ismein ek refusal bhi hai aur ek aisi sale bhi jo drawer khaali karti hai.

### Brute force

Har purana stock ek list mein rakho aur ant mein aakhri entry padho. Jawab sahi aata hai par ek number ke liye hazaaron values padi rehti hain.

### Optimal

`reduce` har move ke liye tumhara function ek baar call karta hai. Wo pichhli baar return hui value aur current move deta hai, aur ant mein aakhri value lautata hai. First value `[start, 0]` pehle move se pehle ki state hai, aur moves na hon to wahi jawab hai. Har step naya pair return karta hai. First value function ke andar likhi hai, isliye har call ko fresh value milti hai.

## Code likho

Input padho, `closeDrawer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: first value ya counter ko function ke bahar rakhna. Pehla drawer sahi dikhta hai, aur baad wale drawers ko uske refusals mil jaate hain.

**`reduce` mein agle step ko jo chahiye, wo sab return hui value mein hona chahiye.**
