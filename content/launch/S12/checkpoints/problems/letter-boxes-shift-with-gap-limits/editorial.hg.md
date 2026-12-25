## Samasya

**Saare boxes aise rakho ki har padosi gap apni range me ho aur weighted khiskana sabse kam ho.**

```text
Input   Output
3       6
0 1
1 5
10 1
3 5
3 5
```

Beech wala box mehenga hai, to wo 1 par rehta hai. Pehle box ko usse kam se kam 3 peeche hona hai to wo −2 par jaata hai, aur teesra zyada se zyada 5 aage, 6 par.

## Samasya samjho

- Baad ka box aane par pehle box ka faisla badal sakta hai.
- Allowed gap har step par alag ho sakta hai aur theek ek doori bhi maang sakta hai.
- Weight ka matlab ek box kai boxes jaisa gina jaata hai.

> **Note:** Jawab me sirf kharch chahiye, to marks dobara banane nahi padte.

## Hal tak pahuncho

### Example 1: do boxes jinhe paas rehna hai

Chaah 0 (weight 1) aur 10 (weight 4), gap 2 se 3 lo. Box 2 bhaari hai, to 10 par rehta hai. Box 1 gap ke hisaab se 0 ke sabse paas, mark 7 par aata hai, kharch 7.

**Kyun ye example?** Isse dikhta hai ki baad ke bhaari box ke liye pehle wala box khisakta hai.

### Brute force

Har mark ka best kharch rakho aur har gap try karo. Marks 10^8 tak faile hain, to asli limits par ye namumkin hai.

### Optimal

Maano `f(x)` aakhri box `x` par ho to best kharch hai. Ye convex hai. Agle box par `f` ka minimum `x − r` se `x − l` tak lete hain: girne wala hissa `l` se daayen jaata hai aur chadhne wala `r` se. Phir `w · |x − a|` judta hai. Break points ek max heap aur ek min heap me rakho, har ek ka ek shift. `w · max(0, x − a)` jodne ke liye `a` ko left me daalo aur upar ki `w` units right me bhejo; doosra aadha iska ulta hai. Har bheji gayi unit `a` se apni doori kharch me jodti hai.

## Code likho

Input padho, `cheapestShift` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:letter-boxes-shift-with-gap-li-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har rakhe point ko ek-ek karke khiskana, jo quadratic hai, ya ye bhoolna ki heap ki entry tootni pad sakti hai.

**Bade coordinates wali convex table do break point heaps aur do shifts me reh sakti hai.**
