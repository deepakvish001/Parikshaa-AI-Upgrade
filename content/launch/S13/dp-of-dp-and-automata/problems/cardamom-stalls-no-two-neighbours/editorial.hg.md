## Samasya

**Bina padosi stalls wala best sum saare market days par jodo.**

```text
Input   Output
4       10
0 1
1 1
1 1
1 2
```

Stall 2 aur 3 hamesha 1 dikhate hain. Chaar dinon ke scores 2, 3, 2 aur 3 hain, to sum 10 hai.

## Samasya samjho

- Ek din matlab har stall par quality ka ek chunaav.
- Agar stalls ke do chunaav same score dete hain, to score do baar nahi ginte.

> **Note:** Ek din ka score ek million tak ho sakta hai, isliye wo state ka hissa nahi ban sakta.

## Hal tak pahuncho

### Example 1: qualities 3, 1, 5

Best sums 3, 3, 8 hain. Gaps 3, phir `max(0, 1 - 3) = 0`, phir `max(0, 5 - 0) = 5` hain. Gaps ka sum 8 hai, wahi score.

**Kyun ye example?** Isse dikhta hai ki ek chhota number poore andar wale DP ko sambhal leta hai.

### Brute force

Saare din banao aur har ek solve karo. 1000 stalls par 1001 qualities ho to dinon ki ginti me karib 3000 digits hain.

### Optimal

`d` ko best sum aur aakhri stall ke bina best sum ka fark maano. Nayi quality `x` ise `max(0, x - d)` banati hai, aur best sum utna hi badhta hai. To har `d` ke liye din gino, aur har stall par purane total ko qualities ki ginti se guna karke `d` guna uski ginti jodo. Ek `d` ke liye naye gaps 0 par ek dher aur lagataar values ka ek block hain, to difference array saari qualities ek step me sambhalta hai.

## Code likho

Input padho, `totalBest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cardamom-stalls-no-two-neighbo-run]]

Time complexity O(n · Q), Q is the largest quality hai aur extra space O(Q) hai.

Aam galti: andar ki dono values ko state banana, jisse bahut zyada states bante hain.

**Sirf wahi difference rakho jo aage kaam aata hai.**
