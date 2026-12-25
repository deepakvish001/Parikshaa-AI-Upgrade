## Samasya

**Recording ke wo hisse gino jinme kam se kam k jingles hon jo koi beat share na karein.**

```text
Input   Output
5 3 2   2
abaab
ab
aa
abaa
```

Sirf beat 1 se shuru hone wali clips me `ab` aur phir `aa` aa sakta hai, aur unhe beat 4 tak jaana padta hai. To 2 clips hain.

## Samasya samjho

- Jingle tabhi ginta hai jab wo poora clip ke andar ho.
- Do gine gaye jingles ek hi beat use nahi kar sakte.
- Jawab karib 5 billion tak ja sakta hai.

> **Note:** Start fix ho to clip tabhi chalti hai jab wo greedy se chune k-ve jingle ke end tak pahunche.

## Hal tak pahuncho

### Example 1: lambe jingle ke andar chhota jingle

Recording `xabcx`, jingles `abc` aur `b`, k = 1 lo. `b` beat 3 par shuru aur beat 3 par hi khatam hota hai, to start 1 se 3 wali clip beat 3 tak pahunchte hi chalti hai. 3 starts aur har ek ke 3 ends, yaani 9 clips.

**Kyun ye example?** Yahan lamba jingle kabhi kaam nahi aata, kyunki jahan bhi wo fit hota hai chhota wala pehle khatam hota hai.

### Brute force

Har start aur har end ke liye andar ke alag jingles ka sabse bada set nikaalo. Jingles dekhne se pehle hi karib 5·10^9 clips hain.

### Optimal

Greedy sabse pehle khatam karta hai: hamesha sabse pehle khatam hone wala jingle lo. Same aakhri beat wala lamba jingle pehle shuru hota hai aur kabhi madad nahi karta, to har beat par sirf sabse chhota rakho, jo automaton aur failure links se milta hai. Har start ke liye wahan ya uske baad shuru hone wale jingles ka sabse pehla end ek suffix minimum hai, aur agli talaash uske ek beat baad shuru hoti hai. Ye agli positions ek jump table banati hain. Doubling se ise k baar lagao, O(n log n) me. Agar k-va jingle beat e par khatam ho, to us start ko n - e clips milti hain, beats 0 se ginte hue.

## Code likho

Input padho, `countClips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:radio-clips-holding-enough-jin-run]]

Time complexity O(L · 26 + n log n) hai aur extra space O(L · 26 + n) hai.

Aam galti: k jumps ek-ek karke chalna. k karib n / 2 ho to billions of steps.

**Matches ko har end par sabse chhote tak ghatao, aur fixed jump ko doubling se dohrao.**
