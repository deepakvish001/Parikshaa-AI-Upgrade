## Samasya

**Allowed length ke theek k roshan hisse chuno jo aapas me na chhuein aur total sabse bada ho.**

```text
Input              Output
7 2 2 3            14
4 -1 3 -5 2 6 -2
```

Hisse 1 se 3 aur 5 se 6 se 6 aur 8 milte hain. Andhere gap wala koi aur allowed joda 14 se zyada nahi deta.

## Samasya samjho

- Ek hisse me `a` se `b` enclosures hain.
- Hisson ke beech ek andhera enclosure zaroori hai.
- Ginti theek `k` honi chahiye, chahe kisi hisse se score ghate.

> **Note:** Position aur ginti wali table tab bahut badi hai jab dono 50000 hon.

## Hal tak pahuncho

### Example 1: ek kharab enclosure wali chhoti trail

Scores 5, -2, 5 aur a = 1, b = 3. Bina keemat ke teeno jalane par 8 wala ek hissa banta hai, par do hisse 10 dete hain. Har hisse ki keemat 3 ho to do hisse 4 dete hain aur ek hissa 5, to ek chuna jata hai.

**Kyun ye example?** Isse dikhta hai ki keemat badhane par hisson ki ginti kaise ghatti hai.

### Brute force

Har position aur hisson ki ginti ke liye best total ki table bharo, aakhri hisse ki har length try karke. Isme billions steps lagte hain.

### Optimal

Maano f(k) theek k hisson ka best total hai. Ye concave hai, isliye har hisse ki ek aisi keemat hai jis par k hisse best hain. Ek keemat ke liye ek pass best total me se har hisse ki keemat ghata kar nikaalta hai: i par khatam hissa j ke baad shuru hota hai, aur j ek sliding window me hai, to deque best start rakhta hai. Barabari me zyada ginti rakho, sabse badi keemat par binary search karo jo kam se kam k hisse le, aur uske total me keemat guna k jodo.

## Code likho

Input padho, `bestGlow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exactly-k-glowing-stretches-of-run]]

Time complexity O(n log S), S is the sum of all |v[i]| hai aur extra space O(n) hai.

Aam galti: Ties ko bhool jaana. Ek keemat par kai gintiyan same total de sakti hain aur k unke beech me ho sakta hai.

**Theek ginti ko aksar har item ki keemat se badla ja sakta hai.**
