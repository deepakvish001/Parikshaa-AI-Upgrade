## Samasya

**Har wo road batao jise akele band karne se koi loop na bache.**

```text
Input   Output
4 5     2 3 4
1 2
2 3
3 4
4 1
1 3
```

Bada loop 1, 2, 3, 4 hai aur 1 se 3 ka shortcut doosra loop 1, 3, 4 banata hai. Roads 3 aur 4 dono me hain, road 5 sirf ek me.

## Samasya samjho

- Theek ek road band hoti hai, aur har loop khatam hona chahiye.
- Road numbers input ke kram se hain.
- Loop hi na ho to output `-1` hai, `0` nahi.

> **Note:** Achhi road map ke har loop par hoti hai.

## Hal tak pahuncho

### Example 1: ek common road wale do loops

Roads 1 se 2, 2 se 1, 2 se 3 aur 3 se 1 lo, number 1 se 4. Loops 1, 2 aur 1, 2, 3 hain. Sirf road 1, yani 1 se 2, dono me hai. Road 2 band karne par 3 wala loop bacha rehta hai.

**Kyun ye example?** Isse dikhta hai ki loop ki roads ko test karna padta hai, kyunki saari kaam nahi karti.

### Brute force

10000 roads me se har ek band karo aur har baar poora map check karo, kul lagbhag 100 million steps.

### Optimal

Jo road kisi loop par nahi, wo us loop ko nahi tod sakti. To depth-first search se koi ek loop dhoondo aur har town tak pahunchne wali road yaad rakho; jab road stack par pade town ko point kare, peeche chal kar loop jama karo. Usme zyada se zyada `n` roads hain. Har ek ko chhod kar bina aane wali road wale towns baar baar hatao; saare `n` hat jaayein to road achhi hai. Zyada se zyada 500 checks.

## Code likho

Input padho, `roadsToClose` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-road-to-close-break-loops-run]]

Time complexity O(n · (n + m)) hai aur extra space O(n + m) hai.

Aam galti: pehle loop ki saari roads ko bina test kiye jawab maan lena.

**Har jawab kisi bhi ek cycle par hota hai, to sirf unhi thodi roads ko test karo.**
