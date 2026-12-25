## Samasya

**Tanker ko gaon 1 se gaon n tak zyada se zyada w gaon ke hops me sabse saste me le jao.**

```text
Input           Output
6 2             49
10 5 30 2 8 0
4 6 1 3 2 1
1 2 5 3 4 2
```

Tanker 6 tak pahunchne se pehle gaon 2 aur 4 par rukta hai. Har hop zyada se zyada 2 lamba hai, aur 49 se sasta koi tareeka nahi.

## Samasya samjho

- Hop ki keemat me shuru wale gaon ki fee aur rate, aur aakhri gaon ka load lagta hai.
- Chhode gaye gaon ka kuch kharch nahi.
- Aakhri hop theek gaon n par khatam hona chahiye.

> **Note:** Rates aur loads upar neeche hote rehte hain, to na lines sorted hain na queries.

## Hal tak pahuncho

### Example 1: do sambhav aakhri stops

Maano gaon 2 ka `dp = 10`, fee 1, rate 5 hai, gaon 3 ka `dp = 14`, fee 2, rate 1, aur gaon 4 ka load 3. Gaon 2 se `11 + 5*3 = 26`. Gaon 3 se `16 + 1*3 = 19`. Mehenga start kam rate ki wajah se jeet jaata hai.

**Kyun ye example?** Isse dikhta hai ki sirf sabse chhota `dp + fee` faisla nahi karta.

### Brute force

Har gaon ke liye pichle w gaon try karo. n = 40000 aur w = 20000 par ye lagbhag 600 million steps hain.

### Optimal

Har gaon j line `rate[j] * x + dp[j] + fee[j]` hai, aur `dp[i]`, `x = load[i]` par pichli w lines me sabse neechi hai. Li Chao tree line jod sakta hai aur apne naye badlaav undo kar sakta hai, par purani line hata nahi sakta. To do trees ki queue banao. Nayi lines naye tree me jaati hain. Jab sabse purani line ko jaana ho aur purana tree khaali ho, to saari intezaar karti lines purane tree me sabse nayi se sabse purani tak daalo, aur naya tree khaali karo. Ab sabse purani line purane tree ka aakhri badlaav hai, to ek undo use hata deta hai. Har line zyada se zyada do baar judti hai.

## Code likho

Input padho, `cheapestTow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tanker-towed-in-short-hops-run]]

Time complexity O(n log L), L = the number of different loads hai aur extra space O(n log L) hai.

Aam galti: sirf sabse chhoti start value wali line rakhna, jaise sliding window minimum me.

**Jo structure sirf undo kar sakta hai, uske do mil kar queue ban jaate hain.**
