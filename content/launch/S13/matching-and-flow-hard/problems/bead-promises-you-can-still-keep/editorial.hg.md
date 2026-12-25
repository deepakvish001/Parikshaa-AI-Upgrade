## Samasya

**Har maang ke baad sabse bada waada batao jiske saath saare zinda waadon ka plan bana rahe.**

```text
Input   Output
3 3 5   5
3 2 4   4
1 2     0
2 3     4
3 3
1 2 5
1 1 4
1 3 2
2 1
1 3 6
```

Event 1 shelf 2 aur 3 ke 6 moti me se 5 leta hai. Event 2 ke liye model 1 aur 2 ka group saare 9 moti le sakta hai aur uske paas 5 ka waada hai, to 4 bachte hain. Event 3 ko kuch khaali nahi milta. Cancel ke baad akeli shelf 3 model 3 ko 4 par rokti hai.

## Samasya samjho

- Waada ek number hai, moti ka set nahi, isliye purane moti doosri shelf par ja sakte hain.
- Cancel utna lautata hai jitne ka waada tha, jitna maanga tha utna nahi.
- Jawab 0 ho sakta hai, aur wo waada bhi baad me cancel ho sakta hai.

> **Note:** Windows ke dono sire sirf right jaate hain. Isi wajah se padosi models ke groups kaafi hain.

## Hal tak pahuncho

### Example 1: beech wale model ke aas-paas ek tang group

Teen shelves lo, har ek par 1 moti, aur windows 1-2, 1-3 aur 2-3. Model 1 aur 3 me se har ek ke paas 1 moti ka waada hai. Ab model 2, 5 maangta hai. Akele model 2 ke group me 3 moti hain aur koi waada nahi. Group 1..3 me 3 moti aur 2 waade hain, to sirf 1 bachta hai. Jawab 1 hai.

**Kyun ye example?** Faisla karne wale group me maangne wala model beech me hai, to sirf uski apni window dekhne se 3 aata hai, jo galat hai.

### Brute force

Ek plan rakho aur baar-baar khaali moti dhoondho. Hazaaron moti ki maang aur 30000 events ke saath ye time par khatam nahi hota.

### Optimal

Hall ki shart se plan tabhi banta hai jab har group `a..b` ke paas `pre[R[b]] - pre[L[a]-1]` moti uske waadon se kam na hon. Agar group ki shelves me gap hai, to uske do hisse aur tang hote hain, isliye kuch chhootta nahi. Naya waada `a ≤ i ≤ b` par sabse chhota spare hai. Segment tree me har block apna sum, best `b` hissa aur best `a` hissa rakhta hai. Leaf `i` se upar chadho: right siblings `b` hissa sudhaarte hain, left siblings `a` hissa.

## Code likho

Input padho, `promisedBeads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bead-promises-you-can-still-ke-run]]

Time complexity O(m + (n + q) log n) hai aur extra space O(m + n + q) hai.

Aam galti: Sirf un groups ko dekhna jo maangne wale model par shuru ya khatam hote hain.

**Jab windows ek hi taraf badhti hain, Hall ki shart intervals par ek minimum hai, aur segment tree use rakh sakta hai.**
