## Samasya

**Wo deploys gino jin par kisi crash alert ka blame nahi aata.**

```text
Input         Output
4 4 5         3
10 20 23 40
3 18 24 46
```

3, 18 aur 46 wale alerts ka blame kisi par nahi, aur 24 wala 23 wale deploy par jaata hai. To chaar me se teen deploys shaant hain.

## Samasya samjho

- `deploys` strictly badhte hain aur `alerts` kabhi ghatte nahi.
- Deploy apne minute se `w` minute baad tak ke alerts leta hai.
- Agla deploy apne minute se kamaan le leta hai, chahe purani window khuli ho.

> **Note:** Deploy ke time par ya baad ka pehla alert hi matter karta hai: wo der se ya door ho to baaki bhi honge.

## Hal tak pahuncho

### Example 1: naya deploy purani window kaat deta hai

Deploys 2 aur 6 par, `w = 10`, aur ek alert 7 par. 2 wale deploy ka pehla alert 7 hai, par 7, 6 se pehle nahi, to wo shaant hai. Blame 6 wale deploy par jaata hai. Jawab 1 hai.

**Kyun ye example?** Isse sabse aam galti dikhti hai: agle deploy ko bhool jaana.

### Brute force

Har deploy ke liye saare alerts scan karo. 40000 aur 40000 me ye 1.6 billion checks hain, bahut slow.

### Optimal

Pointer `j` us pehle alert par rakho jo current deploy se pehle nahi hai. Wo sirf aage badhta hai. Deploy shor wala tab hai jab alert `j` ho, zyada se zyada `w` minute baad ho, aur agle deploy se pehle aaye. Baaki sab deploys shaant hain. Dono pointers milkar zyada se zyada `n + m` baar badhte hain.

## Code likho

Input padho, `safeDeploys` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:deploys-with-no-alert-after-run]]

Time complexity O(n + m) hai aur extra space O(1) extra hai.

Aam galti: deploy wale minute me aaye alert ko chhod dena.

**Dono lists sorted hon to har ek me ek pointer kaafi hai.**
