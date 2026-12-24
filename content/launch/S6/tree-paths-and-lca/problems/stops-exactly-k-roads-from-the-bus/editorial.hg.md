## Samasya

**Stop s se theek k sadak door saare stops badhte kram me do.**

```text
Input                         Output
12                            2 6
8 3 9 4 1 6 2 -1 -1 -1 -1 7
4 4
```

Sample 1 me stop 4 ka parent 3 hai, jiska parent 8 hai. 4, 3, 8, 9 teen sadak hain, aur stop 9 ke children 6 aur 2 hain. Wo 4 sadak door hain, kram me 2 6 print hote hain.

## Samasya samjho

- Doori sadkon me ginte hain, aur har sadak dono taraf jaati hai.
- Chahiye wala stop `s` ke upar ya doosri branch me ho sakta hai.
- `k = 0` par jawab khud `s` hai.

> **Note:** Left aur right links sirf neeche le jaate hain. Upar ka link na ho to doosri branches tak kabhi nahi pahunchoge.

## Hal tak pahuncho

### Example 1: padosiyon ka ghera

`1 2 3 4 5 6 7`, s = 2, k = 2 lo. Round 1 me 1, 4 aur 5 milte hain, parent aur dono children. Round 2 unse aage jaata hai: 1 se 3, aur 4, 5 se kuch naya nahi. Stop 2 dobara nahi gina. Jawab 3.

**Kyun ye example?** Iklauta jawab pehle upar jaane se milta hai. Sirf neeche dhoondhne wala kuch nahi batata.

### Brute force

Har stop ke liye `s` tak ki sadkein alag se gino aur `k` se milao. Lambi line me 10^4 stops ke liye ye karib 10^8 steps hain.

### Optimal

Tree par ek baar chalo aur har stop ke jude hue stops note karo: parent aur children. Phir ise map ki tarah lo. `s` se shuru karke har round me un padosiyon par jao jo pehle nahi dekhe. `k` round baad jo group hai wahi jawab hai; use sort karo. Har sadak do baar dekhi jaati hai, to failaav O(n) hai.

## Code likho

Input padho, `stopsAway` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stops-exactly-k-roads-from-the-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: seen set bhool jaana. Tab failaav wapas peeche chalta hai aur paas ke stops bata deta hai.

**Parent links tree ko har disha me chalne wala map bana dete hain.**
