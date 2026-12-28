## Samasya

**Har array ko pehle fit hone wale rule ke group mein rakho, phir har group ko uski apni settings se train karo.**

```text
Input                  Output
1                      1 0.43875000 1.35250000
3 2 2                  0 0.82500000
dim 1 0.1 0 0.5        -1 4.00000000 5.00000000
start head 0.5 0.1 0
1 0.5
head.weight 2 1 2
1 2
1 0
0 2
head.bias 1 1
1
1
1
stem.weight 2 2 1
4 5
1 1
1 1
```

`head.bias` dono rules se match karta hai par rule 0 ka hai, `head.weight` rule 1 ka hai, aur `stem.weight` kisi se match nahi karta, isliye waisa hi rehta hai.

## Samasya samjho

- Group number list mein rule ki jagah hai, istemal hue groups ki ginti nahi.
- Axes ki ginti lambi axes ki ginti nahi hai: `(1, 2)` mein 2 hain.
- Step ka factor har group ke rate ko ek hi hisse se badalta hai.

> **Note:** Asli training code mein bhi yahi jaal hai. Chauda rule chhote rule ke upar ho to chhote ko kabhi koi array nahi milta, aur koi chetavni nahi aati.

## Hal tak pahuncho

### Example 1: ek weight, do steps

Weight 2, rate 0.1, decay 0.5, beta 0.9, gradients 1 aur 1, factors 1. Memory 1, weight 2 - 0.1 · (1 + 1) = 1.8. Memory 1.9, weight 1.8 - 0.1 · (1.9 + 0.9) = 1.52.

**Kyun ye example?** Doosra step dikhata hai ki decay naye weight 1.8 par napa jaata hai, jabki memory mein sirf gradients hain.

### Brute force

Seedhi lists rakho aur ek ek number update karo. Jawab sahi hai, par Python 60,000 numbers mein se har ek ko alag se sambhalta hai.

### Optimal

Naam aur shape nahi badalte, isliye har group ek hi baar, pehle step se pehle, dhoondo aur pehle match par ruko. Weights ki copy lo aur har array ke liye zeros ki ek memory banao. Har step mein frozen arrays chhodo, memory ko sirf gradient se badlo, aur decay ko bahar jod kar step lo. Har operation poore array par chalta hai, shape koi bhi ho.

## Code likho

Input padho, `train_in_groups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r p + T N) hai aur extra space O(N) hai.

Aam galti: Decay ko memory se pehle gradient mein jod dena. Beta 0.9 ho to decay ka har hissa agle steps mein laut aata hai, aur weights bahut zyada chhote ho jaate hain.

**Pehle match se group ek baar tay karo, phir ek hi loop har group ka kaam karta hai.**
