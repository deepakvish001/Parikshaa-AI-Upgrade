## Samasya

**Chuno ki kin corridors par line lage, taaki line kharcha aur galat ginti ke fine milakar sabse kam hon.**

```text
Input      Output
3          13
1 1 1
10 10 10
1 2 3
2 3 4
```

Sample 1 me 3 rupaye ki ek line aur 10 ka ek fine 13 deta hai, baaki har choice se behtar.

## Samasya samjho

- Fine har ek line ke farak par lagta hai, wish se upar ho ya neeche.
- Kamre me corridors se zyada lines nahi ho sakti.
- Kuch na lagana hamesha mumkin hai.

> **Note:** Ek kamre ka faisla padosi ki ginti badalta hai, isliye kamre ek-ek karke tay nahi ho sakte.

## Hal tak pahuncho

### Example 1: teen bachchon wala kamra

Kamre ko 2 lines chahiye, fine 5, aur parent nahi. Bachchon ke changes -4, 1 aur 6 hain. t = 0, 1, 2, 3 par base ke upar total 10, 1, -3, 8 hain. Best t = 2 hai.

**Kyun ye example?** Isse dikhta hai ki chhote positive change wala bachcha bhi lene layak ho sakta hai.

### Brute force

Corridors ka har set try karo, limits par 2^19999 sets.

### Optimal

Tree ko root karo. Har kamre ke liye `f0` aur `f1` nikaalo: parent wali line ke bina aur saath, uske subtree ka best kharcha. Bachchon ke `f0` ke sum se shuru karo; bachcha `c` jodne par `f1[c] + w - f0[c]` judta hai. `t` jude bachchon ke liye sabse chhote `t` changes best hain, to sort karo, running sum lo aur `fine * |t + up - want|` jodo. Kamre breadth first order ke ulte kram me lo, to recursion nahi chahiye.

## Code likho

Input padho, `cheapestLines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-intercom-lines-wished-c-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf negative change wale bachche jodna, ya theek `want` jitne. Kamre ka apna fine `t` ke saath badalta hai, to har `t` try karna padta hai.

**Bachche bahut aur ginti ek: gains sort karo aur har ginti try karo.**
