## Samasya

**Is mahine ke kharch mein se wo hatao jo purane numbers pehle hi samjhate hain, phir groups compare karo.**

```text
Input    Output
1        0.400000000 0.541602560 0.964800000
5 1
0 2 1
1 5 2
0 6 3
1 7 4
1 12 6
```

Weight 18 / 10 = 1.8 hai. Naye page walon ka pichhle mahine hi 2 zyada tha, aur 4 ke raw gap mein se 1.8 · 2 = 3.6 wahin se aata hai. Sirf 0.4 bachta hai.

## Samasya samjho

- Sirf draw se pehle ka data use ho sakta hai. Baad ka data khud effect ko saath la sakta hai.
- Weights ka ek hi set dono groups ke liye hai.
- Groups ke size bahut alag hon to cut negative bhi ho sakta hai.

> **Note:** 0.5 ka cut utna hi kaam ka hai jitne double customers, bilkul muft.

## Hal tak pahuncho

### Example 1: chaar customers

Purana page: pichhla mahina 2 aur 4, ab 5 aur 9. Naya page: pichhla mahina 3 aur 5, ab 10 aur 12. Group means se purani dooriyan -1, 1, -1, 1 hain aur nayi -2, 2, -1, 1. Products ka jod 6, squares ka 4, isliye weight 1.5. Gap 11 - 7 - 1.5 · (4 - 3) = 2.5 hai.

**Kyun ye example?** Har group ka apna slope hai, 2 aur 1, aur shared weight dono ke beech mein hai.

### Brute force

K normal equations fractions mein likho aur eliminate karo. Sahi hai, par hazaaron customers ke liye plain Python fractions dheeme hain.

### Optimal

Har column pehle apne group mean se naapo to apne group ke mean se doori wahi rehti hai. Tab weights ek least squares problem hain, bina constant ke. `lstsq` zeros wale column ko weight 0 deta hai. Overall means ke saath calmed values nikaalo, aur means aur variances padh lo.

## Code likho

Input padho, `calmer_gap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n K^2) hai aur extra space O(n K) hai.

Aam galti: Overall mean se dooriyon par weights nikaalna. Tab page ka apna effect bhi aisa lagta hai jaise purane numbers use samjhate hon.

**Jo pehle se pata tha use samjhao, aur sirf baaki ko test karo.**
