## Samasya

**Har din do plots se bachne wale daayein-neeche raaste gino.**

```text
Input     Output
3 3 3     1 3 0
2 2 1 3
1 2 1 2
1 2 2 1
```

3 x 3 farm me C(4, 2) = 6 raaste hain. Din 1 par 4 raaste (2, 2) se aur 1 (1, 3) se jaata hai, dono se koi nahi, to 6 - 4 - 1 = 1.

## Samasya samjho

- Cart sirf daayein ya neeche jaati hai.
- Har din apne do plots ke saath alag hai.
- Dono plots ek hi ho sakte hain.

> **Note:** Gintiyan bahut badi hain, to modulo 1000000007 lete hain.

## Hal tak pahuncho

### Example 1: 3 x 4 farm me ek plot

3 x 4 farm me C(5, 2) = 10 raaste hain. Plot (2, 2) se jaane wale: wahan tak C(2, 1) = 2 aur wahan se C(3, 1) = 3, kul 6. To 4 raaste usse bachte hain.

**Kyun ye example?** Isme plot se jaane ka product rule dikhta hai, aur baaki sab terms isi ko dohrate hain.

### Brute force

Har din grid bharo. 100000 x 100000 field me 10^10 plots hain, ek din ke liye bhi bahut zyada.

### Optimal

Raasta h - 1 neeche aur w - 1 daayein moves ka shabd hai, to d neeche aur r daayein wala hissa C(d + r, d) tarikon se chala ja sakta hai. Saare raaste gino, A wale aur B wale hatao, aur dono wale wapas jodo kyunki wo do baar hat gaye. Sirf A phir B ya B phir A me se ek ho sakta hai, doosra term apne aap zero hai. A aur B barabar hon to ek hi baar hatao.

## Code likho

Input padho, `cartRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-farm-cart-two-broken-pat-run]]

Time complexity O(h + w + q) hai aur extra space O(h + w) hai.

Aam galti: sirf A phir B wala order wapas jodna, jabki input me baad wala plot pehle aa sakta hai.

**Jo kharab hai use hatao, aur jo do baar hataya use wapas jodo.**
