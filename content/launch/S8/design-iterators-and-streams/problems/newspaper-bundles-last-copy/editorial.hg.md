## Samasya

**Bundles ke aage se copies do aur har maang ki aakhri copy ka edition batao.**

```text
Input     Output
3 4       7
3 7       5
2 5       8
4 8       -1
2 3 1 5
```

Maang 2, 3, 1 aur 5 hain. Wo bundle 1, 2 aur 3 me khatam hoti hain, aur aakhri ko 5 chahiye jab sirf 3 bachi hain.

## Samasya samjho

- Copies sirf aage se aati hain.
- Jawab us maang ki aakhri copy ka edition hai.
- Bahut badi maang sab khali kar deti hai.

> **Note:** Counts 10^9 tak hain, isliye copies ko ek-ek list nahi kar sakte.

## Hal tak pahuncho

### Example 1: maang jo bundle ke end par khatam ho

Bundles me edition 1 ki 3 aur edition 2 ki 2 copies hain. 3 ki maang poora pehla bundle leti hai, aakhri copy edition 1 ki hai. Phir 1 ki maang edition 2 par jaati hai.

**Kyun ye example?** Theek kinare par khatam hona wahi jagah hai jahan `<` aur `<=` alag jawab dete hain.

### Brute force

Har maang par pehle bundle se counts jodte chalo. 30000 bundles aur maang par ye karodon steps hain.

### Optimal

Khatam bundle dobara kabhi nahi chahiye. Front index aur uski bachi copies rakho. Jab tak usme chahiye se kam hain, ghatao aur aage badho. Phir baaki front bundle se ghatao. Saare moves milakar zyada se zyada n hain.

## Code likho

Ek `NewsBundles` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:newspaper-bundles-last-copy-run]]

Time complexity O(n + q) in all hai aur extra space O(n) hai.

Aam galti: skip test me `<=` lagana, jisse theek barabar wala bundle chhoot jaata hai.

**Run data me poore run koodo aur yaad rakho kahan ruke.**
