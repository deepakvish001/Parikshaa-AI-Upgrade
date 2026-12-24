## Samasya

**Har proposed line ke liye wo jodiyan gino jinka loss ghatega.**

```text
Input   Output
4 3 2   3
1 2 3   0
2 3 3
3 4 3
1 4 2
1 2 5
```

Aaj line ke dono sire 9 door hain. Unke beech 2 loss wali line us jodi aur do do kadam door wali do jodiyon ke kaam aati hai.

## Samasya samjho

- Jodi unordered hai, to sirf `x < y` gino.
- Proposals judte nahi; har ek aaj ke grid se shuru hota hai.
- Judna bhi faayda ginta hai.

> **Note:** Loss positive hain, isliye best chain nayi line do baar kabhi nahi leti.

## Hal tak pahuncho

### Example 1: line ke aar-paar shortcut

Substations 1, 2, 3 ek line me lo, losses 4 aur 4, aur 5 loss wali 1-3 propose karo. Jodi 1,3 8 se 5 hoti hai. Jodi 1,2 1, 3, 2 se 9 me ja sakti hai, jo 4 se buri hai. To sirf ek jodi ko faayda.

**Kyun ye example?** Isse dikhta hai ki nayi line paas ki har jodi ke kaam nahi aati.

### Brute force

Line jodo, saare loss shuru se phir nikaalo, aur milaao. Ye bhaari kaam 300 baar dohraata hai.

### Optimal

Aaj ki table ek baar banao. Nayi line wali chain x se ek sire tak purani lines se jaati hai, line paar karti hai, aur doosre sire se y tak purani lines se. To uska loss d[x][a] + w + d[b][y] hai, ya a aur b badal kar wahi. Dono me se koi d[x][y] se kam ho to jodi gino. Na juda hona bas ek bahut bada number hai, isliye do groups judne ka alag case nahi chahiye.

## Code likho

Input padho, `helpedPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:proposed-line-helped-pairs-run]]

Time complexity O(n³ + q · n²) hai aur extra space O(n²) hai.

Aam galti: nayi line ka sirf ek direction check karna. Aadhi faayde wali jodiyan use ulti taraf se paar karti hain.

**Ek nayi edge apne do siron ke zariye n square time me saari jodiyan update karti hai.**
