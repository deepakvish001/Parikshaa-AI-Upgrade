## Samasya

**Crates ko `k` wale trucks me baanto taaki `j`-ven sabse halke weights ka sum sabse chhota ho, aur phir sabse bada.**

```text
Input         Output
6 3 2         9 11
5 1 9 4 7 4
```

Weights 1 4 4 5 7 9 ke saath sasta plan 4 aur 5 deta hai, aur mehenga plan 7 aur 4, to jawab 9 aur 11 hain.

## Samasya samjho

- Har truck theek `k` crates leta hai.
- Truck ke sirf `j`-ven sabse halke crate ka paisa lagta hai.
- Dono jawab do alag baantne se milte hain.

> **Note:** Tumhe bas kiraye wale crates chunne hain. Baaki ko unke aas-paas fit hona hai.

## Hal tak pahuncho

### Example 1: ek alag shakal, `k = 2`

Weights 1, 5, 6, 8 lo, `k = 2` aur `j = 1`. Sasta: halke crate ka kiraya hai, to 1 aur 5 do, total 6. Mehenga: (6, 8) aur (1, 5) jodo, 6 aur 1 do, total 7.

**Kyun ye example?** Isse dikhta hai ki dono plans me kiraye wale crates alag hain.

### Brute force

Trucks me har tarah baant kar dekho. 30 crates me bhi tareeke bahut zyada hain.

### Optimal

Maano `t = n / k` aur sort karo. Saste plan me `i`-ve sabse chhote kiraye ko dekho. `i` sabse chhote kiraye wale har truck me `j` crates usse bhaari nahi hain, to kam se kam `i·j` crates usse bhaari nahi. Isliye wo kam se kam sorted position `i·j` ke crate jitna hai. Ye saari hadein mil jaati hain: truck `i` ko agle `j` sabse halke crates do, aur har truck me `k - j` sabse bhaari bhar do. Mehenge plan me yahi tark upar se chalta hai: har kiraya crate ke saath `k - j + 1` crates usse halke nahi hote, to `i`-va sabse bada kiraya upar se `i·(k - j + 1)`-ve crate se bada nahi ho sakta. Us size ke bhaari blocks, halke bharav ke saath, use paa lete hain.

## Code likho

Input padho, `fareRange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mandi-truck-jth-crate-fare-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sorted list ko `k` ke blocks me kaatna. Aam taur par ye kisi bhi taraf sahi nahi.

**Pehle har kiraye ki hadd nikaalo, phir aise trucks banao jo har hadd ko chhoo lein.**
