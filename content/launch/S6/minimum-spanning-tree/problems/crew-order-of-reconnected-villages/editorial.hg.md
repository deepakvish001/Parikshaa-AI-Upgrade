## Samasya

**Crew ke niyam ko follow karo aur gaon ka kram aur kharcha batao.**

```text
Input   Output
5 5 1   4 9
1 3 4   1 3 2 4
1 2 6
3 2 3
2 4 2
3 4 5
```

Gaon 1 se sadkein 4 aur 6 ki hain, to pehle 3. Ab bahar jaane wali sadkein 6, 3 aur 5 ki hain, to agla 2. Phir 2-4 wali 2 kharche ki sadak jeetti hai. Total 4 + 3 + 2 = 9.

## Samasya samjho

- Crew sirf reached region se bahar ki taraf banati hai.
- `k` me depot bhi gina jaata hai.
- Tie naye gaon ke number se tay hota hai, purane ke nahi.

> **Note:** Door wali bahut sasti sadak tab tak kaam nahi aati jab tak region use chhu na le, isliye saari sadkein kharche se sort karne par kram galat aata hai.

## Hal tak pahuncho

### Example 1: mehngi sadak ke peeche sasti sadak

1 se shuru karo, sadkein 1-2 kharcha 8, 1-3 kharcha 9 aur 2-4 kharcha 1. Options sirf 8 aur 9 hain, to pehle 2. Ab 1 wali 2-4 khul gayi aur 4 reached. Phir 9 me 3. Kram 1 2 4 3, total 18.

**Kyun ye example?** Sabse sasti sadak sabse pehle nahi banti.

### Brute force

Har step par saari sadkein dekh kar region se bahar jaane wali best lo: O(n · m), limits par karib 1.6 billion.

### Optimal

Region se bahar jaane wali sadkein (kharcha, door wala gaon) pairs ke min-heap me rakho. Sabse chhota pair hi crew ki agli choice hai, tie samet. Nikaalne par gaon pehle hi kisi sasti sadak se reached ho sakta hai, to chhod do. Warna mark karo, kharcha jodo aur uski sadkein daalo. Har sadak heap me zyada se zyada do baar jaati hai.

## Code likho

Input padho, `crewOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crew-order-of-reconnected-vill-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: depot se doori ko heap key banana. Wo shortest path wala method hai aur alag sadkein banata hai.

**Prim me key ek edge hoti hai; Dijkstra me poora path.**
