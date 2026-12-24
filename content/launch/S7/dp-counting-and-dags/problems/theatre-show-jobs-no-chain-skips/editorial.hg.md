## Samasya

**Wo kaam batao jo har sabse lambi chain me hain.**

```text
Input       Output
5 4         2
2 3 3 4 1   1 4
1 2
1 3
2 4
3 4
```

Chains 1-2-4 aur 1-3-4 dono 9 din leti hain. Kaam 2 ek me nahi aur kaam 3 doosri me nahi, to sirf 1 aur 4 bachte hain.

## Samasya samjho

- Chain niyamon ko seedha follow karti hai, ek kaam se agle par.
- Sabse lambi chains kai ho sakti hain.
- Ek sabse lambi chain wala kaam doosri me gaayab ho sakta hai.

> **Note:** Kisi sabse lambi chain par hona check karna aasaan hai. Sab par hone ke liye dekhna padta hai ki us time aur kya chal raha hai.

## Hal tak pahuncho

### Example 1: do chhote kaamon ke saath ek lamba kaam

4 din ka akela kaam A lo, aur kaam B phir C, har ek 2 din ka. Dono chains 4 din leti hain. Teeno kaam critical hain, par time line par A, B aur C ko overlap karta hai, to koi kaam har sabse lambi chain par nahi.

**Kyun ye example?** Koi saanjha kaam nahi, halaanki har kaam kisi sabse lambi chain par hai.

### Brute force

Saari chains likho, sabse lambi rakho aur unke job sets ka saanjha lo. Ek ke baad ek forks hon to chains ki ginti har baar double hoti hai.

### Optimal

Topological order me `start` nikaalo, har kaam ka sabse jaldi start, aur ulta chal kar `tail`, us kaam se shuru hone wali sabse lambi chain. Kaam critical hai jab `start + tail` poori lambai ho. Har sabse lambi chain 0 se end tak ka time critical kaamon se bharti hai, ek ke baad ek, bina gap ke. To critical kaam sab par tabhi hai jab uske time ke kisi hisse me koi doosra critical kaam na chale. Critical kaamon ko start se sort karo, pehle tak ka sabse door end rakho, aur agla start dekho.

## Code likho

Input padho, `mustJobs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:theatre-show-jobs-no-chain-ski-run]]

Time complexity O(n log n + m) hai aur extra space O(n + m) hai.

Aam galti: sirf time me agle kaam ko check karna. Pehle wala lamba kaam abhi bhi chal sakta hai.

**Time line par jo kaam akela chalta hai, uski jagah koi nahi le sakta.**
