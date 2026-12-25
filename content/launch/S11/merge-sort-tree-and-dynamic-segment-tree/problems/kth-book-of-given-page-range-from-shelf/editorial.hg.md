## Samasya

**Har student ke liye l se k-vi us kitab ki position batao jiske pages [x, y] me hain.**

```text
Input                       Output
7 4                         3
120 300 80 250 90 400 100   7
1 2 70 130                  6
7 2 70 130                  -1
5 3 200 500
3 2 250 300
```

Pehla start 1 hai aur doosri fit kitab position 3 par hai. Wahi jawab agle student ke 7 ko start 4 banata hai. Teesra start 2 hai aur teesri moti kitab 6 par hai.

## Samasya samjho

- `e` start nahi hai; start `e XOR last` hai.
- Page range ke dono ends shaamil hain.
- Position `l` se pehle ki kitab kabhi nahi ginti.

> **Note:** Har sawaal pichhle ke baad hi khulta hai, isliye diye gaye order me hi jawab dene padte hain.

## Hal tak pahuncho

### Example 1: chaar kitabon ka ek block

Shelf par 50, 200, 60, 70 hain. Position 1 se 40 se 80 pages wali doosri kitab chahiye. Left pair me sirf ek fit kitab hai, 50. To right pair par jaate hain aur wahan pehli fit kitab dhoondhte hain. Wo 60 hai, position 3 par. Har pair ki sorted copy, (50, 200) aur (60, 70), ye ginti binary search se deti hai.

**Kyun ye example?** Sorted blocks kitabon ka order kho dete hain, isliye poore block me ginte hain aur phir position paane ke liye neeche utarte hain.

### Brute force

l se chalo aur fit kitabein ek ek karke gino. 25000 students aur 30000 kitabon par 750 million steps tak ho jaate hain.

### Optimal

Segment tree ka har node apni kitabon ke page counts sorted rakhta hai. Tab node me fit kitabein do binary search se pata chalti hain. l se n tak ki kitabein left se right O(log n) nodes se cover hoti hain. Jab tak node me k se kam fit kitabein hain, uski ginti k se ghatao aur aage badho. Pehle kaafi wale node me utro: left child me kam se kam k hain to left, warna uski ginti ghata kar right. Har step ek binary search hai, to ek sawaal O(log² n) ka.

## Code likho

Input padho, `kthBooks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-book-of-given-page-range-f-run]]

Time complexity O(n log n + q log² n) hai aur extra space O(n log n) hai.

Aam galti: -1 ke baad purani key rakhna. Statement use 0 banata hai.

**Pehle poore sorted blocks gino, phir k-vi wale block me descend karo.**
