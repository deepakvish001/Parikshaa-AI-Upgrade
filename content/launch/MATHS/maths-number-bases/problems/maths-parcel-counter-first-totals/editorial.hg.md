## Samasya

**Har size ke zyada se zyada c weights se bane pehle K totals jodo, modulo 1000000007.**

```text
Input    Output
2        27
3 1 5    24
10 2 4
```

b = 3 aur c = 1 me har size zyada se zyada ek baar lagta hai. Paanch sabse chhote totals 1, 3, 4, 9 aur 10 hain, jinka sum 27 hai.

## Samasya samjho

- Total wo number hai jiske base `b` ke saare digits `c` tak hain.
- `c < b` ka matlab hai ki do alag choices kabhi same total nahi deti.
- `K` bahut bada hai, isliye totals ki list nahi ban sakti.

> **Note:** Jawab modulo 1000000007 me liya jaata hai, lekin K ko khud kabhi reduce mat karo.

## Hal tak pahuncho

### Example 1: teen digits ke blocks

b = 10, c = 2, K = 5 lo. Base 3 me 1 se 5 tak numbers 1, 2, 10, 11, 12 hain. Base 10 me padho to 1, 2, 10, 11, 12, aur sum 36 hai.

**Kyun ye example?** Base 3 se base 10 wala kadam dikhata hai ki kram wahi rehta hai, sirf values badalti hain.

### Brute force

Weights ki har choice banao, totals sort karo aur pehle K jodo. K 10^15 ke paas ho to kam se kam itni choices hain, ye kabhi khatam nahi hoga.

### Optimal

Total base b ki digit string hai jisme digits 0 se c hain. c, b se chhota hai, isliye lambi ya dictionary order me badi string bada number hai, bilkul base c+1 jaisa kram. To j-wa total, j ko base c+1 me likh kar base b me padhna hai. Ab j = 0 se K tak position dar position jodo. Position i par digits (c+1)^(i+1) numbers ke blocks me dohrate hain, har block me har digit (c+1)^i baar. Poore blocks jodo, phir adhoora block, aur b^i se modulo 1000000007 me multiply karo.

## Code likho

Input padho, `firstTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-parcel-counter-first-tot-run]]

Time complexity O(t · log K) hai aur extra space O(1) hai.

Aam galti: Blocks, block size aur digit sum ke product ko overflow hone dena. Har multiply ke baad reduce karo.

**Jab digits limited hon, to k-wa aisa number, chhote base me likha k hai jise bade base me padhte hain.**
