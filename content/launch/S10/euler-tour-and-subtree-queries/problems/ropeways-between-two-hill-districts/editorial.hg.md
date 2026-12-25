## Samasya

**Villages ki har jodi ke liye unke do districts ke beech ke ropeways gino.**

```text
Input         Output
7 5 3         3
1 1 2 2 3 3   3
4 6           1
5 7
4 5
2 3
6 1
2 3
1 2
5 4
```

2 aur 3 ke districts alag hain, aur teen ropeway paar jaate hain. Village 2, village 1 ke andar hai, to district 1 me se village 2, 4 aur 5 nikal jaate hain.

## Samasya samjho

- District ek village ke neeche ke saare villages hain, aur agar doosra district uske andar hai to wo nikal jaata hai.
- Dono districts me koi village common nahi hota.
- Unhi villages ke beech ke kai ropeways alag alag gine jaate hain.

> **Note:** Upar wala village `x` bhi ho sakta hai aur `y` bhi. Dono case me cut chahiye.

## Hal tak pahuncho

### Example 1: ek line aur ek branch

Villages 1, 2, 3 ek line me lo aur village 4 ko village 1 ke neeche. Visit numbers 1, 2, 3, 4 hain. District 2 range 2 se 3 hai, aur district 4 range 4 se 4. Ropeway 3-4 point (3, 4) hai, jo us rectangle ke andar hai.

**Kyun ye example?** Isse dikhta hai ki numbers ki ek range poora district hai, to ropeway ka test point ka test ban jaata hai.

### Brute force

Har query ke liye har ropeway test karo. Ye tree walk ke saath lagbhag 875 million tests hain, bahut slow.

### Optimal

Depth-first walk ke order me villages ko number do. `v` ke neeche wale villages ko ek lagataar range milti hai. Bahar wala district apni range me se andar wali range nikaal kar banta hai, to zyada se zyada do ranges. Har ropeway ko do points banao, (pehla sira, doosra sira) aur ulta. Query un points ko maangti hai jinka pehla number ek district ki range me aur doosra doosre me ho. Districts milte nahi, to har ropeway ek hi baar ginta hai. Saari queries saath karo: pehle number par aage badho, points Fenwick tree me daalo, aur range ke ant ki ginti me se shuru se pehle ki ginti ghatao.

## Code likho

Input padho, `districtRopeways` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ropeways-between-two-hill-dist-run]]

Time complexity O((n + m + q) log n) hai aur extra space O(n + m + q) hai.

Aam galti: andar wale district ko tabhi nikaalna jab wo `y` ka ho.

**Do subtrees milkar ek rectangle banate hain.**
