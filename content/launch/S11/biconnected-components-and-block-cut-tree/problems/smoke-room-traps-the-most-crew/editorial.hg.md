## Samasya

**Wo ek dhuen wala kamra chuno jisse sabse zyada logon ke paas sadak tak ka raasta na bache.**

```text
Input         Output
6 6 2         2 10
4 1 2 3 5 6
1 6
1 2
2 3
3 4
4 2
2 5
2 6
```

Kamre 3, 4 aur 5 se kamre 1 aur 6 ke darwazon tak har raasta kamre 2 se jata hai, isliye uska dhuan 2 + 3 + 5 = 10 log phansata hai.

## Samasya samjho

- Aadmi safe hai agar kisi bhi chalu darwaze tak raasta ho, kisi ek tay darwaze tak nahi.
- Dhuen wale kamre ke andar ke log gine nahi jaate.
- Sum 5 billion tak ja sakta hai, isliye 64-bit integers lo.

> **Note:** Drill se pehle har kamre se kisi darwaze tak pahuncha ja sakta hai.

## Hal tak pahuncho

### Example 1: line ke beech me darwaza

Kamre 1-2-3-4 ek line me lo, har ek me ek aadmi, aur darwaza sirf kamre 2 me. Kamre 2 ka dhuan wo darwaza band kar deta hai, to kamre 1, 3 aur 4 phans jaate hain: 3 log. Kamre 3 ka dhuan sirf kamre 4 ko phansata hai: 1 aadmi. Jawab kamra 2, ginti 3 hai.

**Kyun ye example?** Isse dikhta hai ki darwaze wala kamra gaya to uska darwaza bhi gaya.

### Brute force

Har kamre ko baari baari hatao aur baaki saare darwazon se search karo. Ye n searches hain, sabse bade size par karib 5 billion steps.

### Optimal

Sadak ke liye ek naya vertex banao aur use har darwaze wale kamre se jodo. Ab aadmi theek tab phansta hai jab kamra x hatane par wo sadak wale vertex se kat jaye. DFS sadak se shuru karo. x ke child c ke liye, agar `low[c] >= tin[x]` hai, to c ke subtree se koi cheez x ke upar nahi pahunchti, yani poora subtree kat gaya. Agar low chhota hai to koi back edge use bacha leta hai, shayad doosre darwaze se. Log neeche se upar jodo, har x ke kate subtrees ka sum lo, aur sabse bada rakho, barabari me chhota number.

## Code likho

Input padho, `worstSmoke` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smoke-room-traps-the-most-crew-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: DFS ko ek darwaze se shuru karke baaki darwazon ko bhool jaana.

**Ek bahar ka vertex jodne se kai exits ek exit ban jaate hain.**
