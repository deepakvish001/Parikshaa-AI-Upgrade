## Samasya

**Training run ki photo bachao aur usse aisa run banao jo bilkul waise aage badhe jaise purana badhta.**

```text
Input                   Output
1                       2.576000
1 1 1 0.1 0.5 2 5 3 1   -10.560000
0                       2.576000
1 2                     6.150400 0.000000 0 3
1 4
```

Speed -8 aur step count 1 photo mein hain, isliye step 2 mein phir speed -11.2 aur poora rate 0.1 hai, aur step 3 2.576 par khatam hota hai.

## Samasya samjho

- Do epochs ke beech `place` 0 hota hai; agla `step` tab shuffle karta hai.
- Har shuffle pichhle order se shuru hota hai, isliye wahan bhi order chahiye.
- Settings aur data kabhi nahi badalte; wo bahar rehte hain.

> **Note:** Jo resume kuch bhool jaata hai, wo koi error nahi deta. Loss bas thodi der ajeeb dikhta hai, isliye use bina ruke run se milana zaroori hai.

## Hal tak pahuncho

### Example 1: speed chhoot gayi

Push 0.9, speed 10, slope 2 aur rate 0.1 ho to agle step ki speed 11 hai aur wo 1.1 chalta hai. Speed bhool gaye to wo sirf 2 hai, aur step 0.2 chalta hai.

**Kyun ye example?** Ek bhoola hua number agle hi step ko badal deta hai, aur uske baad ke har step ko.

### Brute force

Kuch mat bachao aur har cut ke baad step 1 se phir train karo. Ye sahi hai, par lambe run mein 50 cuts par wahi kaam kai baar hota hai.

### Optimal

Likho ki `step` aur `shuffle` kis kis mein likhte hain: `w`, `speed`, `order`, `place`, `dice`, `steps`, `gathered`, `best_loss`, `best_w`. Har ek ko plain list ya number mein copy karo. Resume ke liye naya run banao aur ye nau uske upar rakh do, arrays ko arrays ki tarah, order ko whole numbers mein.

## Code likho

Input padho, run chalao, har baar bijli jaane par `pack` aur `unpack` ko call karo, aur ant ka state print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + d) a photo hai aur extra space O(n + d) hai.

Aam galti: Array ko hi dictionary mein daal dena. `step` use apni jagah par badalta hai, isliye photo run ke saath khisak jaati hai.

**Agar step usmein likhta hai, to checkpoint mein wo hona hi chahiye.**
