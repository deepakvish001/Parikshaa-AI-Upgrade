## Samasya

**Har photo ke din ko sines aur cosines ke code mein badlo, aur usse uske feature map ke channels ko scale aur shift karo.**

```text
Input           Output
1               0.000000 1.000000 0.000000
1 1 1 2 3 100   8.000000 -1.000000
0
5 5
0.5 2
9 9
4 -2
```

Day 0 ka code 0, 1, 0 hai. Scale 0.5 aur shift 2 hai, isliye 4 ban jaata hai 8 aur -2 ban jaata hai -1.

## Samasya samjho

- Pehle `half` sines aate hain, phir `half` cosines, phir ek 0 sirf jab `d` odd ho.
- Har photo ka apna code hai, aur har channel ka apna scale aur shift.
- Scale 0 aur shift 0 ho to map waisa hi rehta hai.

> **Note:** Tez suiyan paas ke dinon mein farq batati hain, dheemi suiyan shuru ke aur baad ke dinon mein. Milkar har din ko apni pehchaan milti hai.

## Hal tak pahuncho

### Example 1: size 4 aur P 100

Yahan `half` 2 hai aur frequencies 1 aur 0.1 hain. Day 10 ke angles 10 aur 1 hain. Code -0.544, 0.841, -0.839, 0.540 hai.

**Kyun ye example?** Do frequencies mein hi dikh jaata hai ki ek sui poora chakkar paar kar chuki hai aur doosri nahi.

### Brute force

Photos, channels aur pixels par loops sahi numbers dete hain, par har pixel par ek Python step lagta hai.

### Optimal

Days ka column aur frequencies ki row multiply karke angles ki table banti hai. Sines, cosines aur zero column jodo. Ek matrix product har photo ke `2 * C` numbers deta hai; unhe do hisson mein baanto, length 1 ke do axis jodo aur maps par lagao.

## Code likho

Input padho, `read_the_clock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N (d C + C H W)) hai aur extra space O(N (d + C H W)) hai.

Aam galti: Power ko `half` ki jagah `d` se divide karna. Code phir bhi theek dikhta hai, par trained network galat din padhta hai.

**Alag speed ki kai suiyan ek number ko padhna aasaan bana deti hain.**
