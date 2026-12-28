## Samasya

**Haath se likhe training loop ko theek karo taaki har batch apne hi gradient se ek step le.**

```text
Input         Output
1             1.880000 1.240000
2 1 1 1 0.1
1
2
3 5
0 0
```

Akeli doosri row weight par 1.28 ka step maangti hai. Mila hua program pehli row ka 0.6 bhi dohrata hai, isliye 2.48 par khatam hota hai.

## Samasya samjho

- `size` `n` se bada ho sakta hai; tab har epoch ek hi batch hai.
- Chhota aakhri batch apni rows ki ginti se divide hota hai.
- Bias ka bhi gradient hota hai, aur use bhi utna hi dhyaan chahiye.

> **Note:** Bade training tools jaan-boojh kar gradients jodte hain, taaki kai chhote batches ek bade batch ki tarah kaam karein. Isiliye wo tumse khud clear karne ko kehte hain.

## Hal tak pahuncho

### Example 1: ek row, teen epochs

Row x = 1 hai, daam 8, rate 0.25, aur dono numbers 0 se shuru. Error -8 hai, gradients -16, aur dono numbers 4 ban jaate hain. Prediction 8 hai, error 0, aur epochs 2 aur 3 kuch nahi badalte. Purana -16 sum mein rehta to wo 8 ban jaate aur phir aur aage jaate.

**Kyun ye example?** Jo model pehle se fit hai use khada rehna chahiye. Kisi bhi training loop ka ye sabse tez test hai.

### Brute force

Batches, features aur rows par seedhe loops, har gradient naye sum se. Multiplications utne hi hain, bas Python mein dheeme.

### Optimal

Program ke gradient ko sirf abhi ke batch se nikale gradient se milao. Batch 1 par dono barabar hain aur batch 2 par theek batch 1 ke gradient jitna farq hai. Yaani sum kabhi khaali nahi hota. Batch loop mein sabse pehle `grad_w` aur `grad_b` ko zero karo, ya `+=` ki jagah `=` se value do.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(epochs · n · d) hai aur extra space O(size + d) hai.

Aam galti: Har epoch mein ek baar clear karna. Jab epoch ek batch ka ho tab sahi dikhta hai, aur do batches par phir jama hone lagta hai.

**Ek batch, ek naya gradient, ek step.**
