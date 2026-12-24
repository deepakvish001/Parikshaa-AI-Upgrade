## Samasya

**Zyada se zyada `k` repeat wala sabse lamba lagataar hissa aur uski pehli start batao.**

```text
Input         Output
6 1           4 1
4 7 4 9 7 9
```

`4 7 4 9` me sirf doosra 4 repeat hai. 7 jodne se doosra repeat aata hai, jo `k = 1` me nahi chalta. 5 ke har doosre hisse me bhi do repeat hain.

## Samasya samjho

- Hissa lagataar entries ka block hai, chuni hui entries nahi.
- Jo kitab hisse me `c` baar hai wo `c - 1` repeat deti hai.
- `k` repeats saari kitabon ke liye saajhe hain.

> **Note:** Entry hatane se repeat kabhi nahi badhta, isliye achhe hisse ka har tukda achha hai.

## Hal tak pahuncho

### Example 1: aisa log jisme start ko aage koodna padta hai

`k = 0` aur log 8, 6, 6, 2 lo. Hissa 8 6 tak badhta hai. Agla 6 repeat hai, to left se entries nikalti hain: pehle 8, jisse kuch nahi badalta, phir purana 6. Ab hissa 6 hai, phir 6 2. Sabse lambi length 2, pehli baar position 1 par.

**Kyun ye example?** Isse dikhta hai ki ek entry hatana kaafi nahi bhi ho sakta.

### Brute force

Har position se right chalo aur repeats gino jab tak `k` se zyada na ho. `k` bada ho to har walk ant tak jaati hai, kul karib 5 billion steps.

### Optimal

Achhe hisse ke tukde achhe hote hain, isliye end aage badhne par best start sirf aage badhti hai. Window me har kitab ki ginti ka array aur repeats ka ek total rakho. Nayi entry tab repeat hai jab uski kitab pehle se andar ho. Total `k` se upar ho to left wali entry hatao; total tabhi ghatta hai jab uski doosri copy bachi ho. Dono sire zyada se zyada `n` baar chalte hain.

## Code likho

Input padho, `longestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-issue-log-few-repeats-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har kitab ko apne alag `k` repeat dena. Limit ek saajha total hai.

**Jab achhe block ka har tukda achha ho, to window chalao.**
