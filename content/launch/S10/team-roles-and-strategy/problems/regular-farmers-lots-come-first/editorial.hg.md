## Samasya

**Ek taraazu par zyada se zyada lots becho aur har purana lot bhi bike.**

```text
Input     Output
4         3
4 2 3 2
4 5 6 9
0 0 1 0
```

Pehle do lots ke baad total 6 hai, cut-off 5 se aage, to 4 minute wala lot hatta hai. Phir lot 3 aur 4 fit ho jaate hain.

## Samasya samjho

- Lots ka set tabhi fit hota hai jab wo cut-off order me fit ho.
- Purana lot kabhi nahi hatta, optional hat sakta hai.
- Jawab me har bika lot gina jaata hai.

> **Note:** Hataya hua lot wapas laane ki zaroorat kabhi nahi padti: wo bahar hi rehta hai.

## Hal tak pahuncho

### Example 1: ek purana lot do ko bahar karta hai

3-3 minute ke teen optional lots lo jinka cut-off 9 hai, phir 7 minute ka purana lot jiska cut-off 10 hai. Pehle teen 9 minute bharte hain. Purana lot total 16 kar deta hai. Ek optional hatane par 13, doosra hatane par 10. Ab fit hai, 2 lots bikte hain.

**Kyun ye example?** Isse dikhta hai ki ek lot ek se zyada drop karwa sakta hai.

### Brute force

Optional lots ka har set check karna 2^n sets hai, 40000 lots par namumkin.

### Optimal

Cut-off order me chalo aur har lot lo. Agar total minute abhi ke cut-off se aage jaaye, to koi liya hua lot jaana hi hai. Sabse lamba optional lot hatane se sabse zyada minute bachte hain aur sirf ek sale jaati hai, isliye baad ke lots ke liye sabse zyada jagah bachti hai. Optional lots ko max-heap me rakho. Total phir bhi zyada ho aur heap khaali ho, to sirf purane lots bache hain, jawab -1.

## Code likho

Input padho, `mostSold` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:regular-farmers-lots-come-firs-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: pehle purane lots rakhna aur phir chhote optional lots ek ek karke jodna. Kharab cut-off wala ek chhota lot do doosron ko rok sakta hai.

**Time kam pade to sabse lambi wo cheez chhodo jise chhodne ki ijazat hai.**
