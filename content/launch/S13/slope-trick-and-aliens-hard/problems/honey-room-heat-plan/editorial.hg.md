## Samasya

**Har batch ka temperature chuno taaki kharab honey aur heating ka cost milkar sabse kam ho.**

```text
Input       Output
5           8
6 3 5 9 4   6 5 5 5 4
2 1 3 1 2
1 2 1 1
```

6, 5, 5, 5, 4 par changes ka cost 2, batch 2 ka 2 aur batch 4 ka 4 hai. Koi plan 8 se neeche nahi.

## Samasya samjho

- Loss aur ek plan print karo; koi bhi best plan theek hai.
- Shuruaati temperature free hai, paisa sirf batches ke beech ke changes ka lagta hai.
- Ek batch ho to loss 0 hai.

> **Note:** Sabse bade best value se upar ya sabse chhote se neeche ka temperature kabhi madad nahi karta, isliye range koi rok nahi.

## Hal tak pahuncho

### Example 1: beech me ek bhaari batch

Best values 5, 9, 5, weights 1, 4, 9, har change ka cost 2. Batch 1 ke baad slopes -1 aur 1 hain. Batch 2 unhe sabse left me -5 aur sabse right me 5 bana deta hai. Dono side 2 tak kaatne par dono kaat 9 par aate hain. To batch 2, 9 par hai, jabki batch 3, 5 par hai.

**Kyun ye example?** Kaat batati hai ki har possible agle temperature ke liye batch ki best jagah kya hai.

### Brute force

Har batch ke liye saare temperatures par table. 40000 alag values par ye 1.6 billion entries hain.

### Optimal

Aakhri temperature ke function ki tarah loss convex hai. Agle batch se pehle, `change[i]` se tez slope ki jagah change ka paisa de dete hain. Isliye dono baahri siron se tukde tab tak kaato jab tak slopes fit na ho jaayein. Naya batch `2 * weight[i]` size ka bend point jodta hai. Har tukda ek hi baar kat-ta hai. Har side ki aakhri kaat ki jagah store karo. Phir peeche chalo: temperature agla wala hi hai, do jagahon ke beech clamp kiya hua.

## Code likho

Input padho, `heatPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:honey-room-heat-plan-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har step ke sabse neeche wale point ko uska temperature maan lena. Best choice agle batch par depend karti hai.

**Change ka price bend points ko nahi hilata; wo slopes ko kaatta hai.**
