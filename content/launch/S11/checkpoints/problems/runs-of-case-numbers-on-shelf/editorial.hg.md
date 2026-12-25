## Samasya

**Har locked sawal ke liye boxes l se r me lagataar case numbers ke runs gino.**

```text
Input       Output
5 4         1 2 1 2
4 2 3 5 2
0 3
4 0
0 4
1 3
```

Pehle sawal me x = 0, y = 3 aur last = 0 hai, to boxes 1 se 4: numbers 2, 3, 4 aur 5 se 1 run banta hai. Ye 1 agla sawal kholta hai.

## Samasya samjho

- Case number ek hi baar ginta hai, chahe kitne bhi boxes par ho.
- Run maujood numbers ka lagataar block hai.
- Jawab aage ke sawal kholte hain, isliye sawal ek-ek karke hi solve honge.

> **Note:** Yahan sawalon ko sort ya reorder nahi kar sakte.

## Hal tak pahuncho

### Example 1: ek gap jo bhar jaata hai

Boxes 1 3 2 lo. Do boxes ke baad number 1 ki aakhri jagah 1 aur number 3 ki 2 hai, do runs. Box 3 par 2 hai: ab number 1 run khatam nahi karta, 2 bhi nahi kyunki 3 maujood hai, aur teeno boxes se 1 run banta hai.

**Kyun ye example?** Ek box apne number aur usse neeche wale number, dono ke marks badal sakta hai.

### Brute force

Boxes l se r ke numbers set me daalo aur wo gino jinka agla number nahi. Ek sawal 45000 steps le sakta hai, aur sawal 45000 hain.

### Optimal

Har run ko uske sabse bade number v par gino. Right end r ke liye v maujood aur v+1 gayab theek tab hai jab `last[v+1] < l ≤ last[v]`. To `last[v]` par +1 aur `last[v+1]` par -1 rakho, aur jawab l se aage ke saare marks ka sum hai. Number v wala naya box sirf v aur v-1 ke marks badalta hai, zyada se zyada chhe points. Har r ke liye persistent sum tree ka ek version rakho.

## Code likho

Input padho, `countRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:runs-of-case-numbers-on-shelf-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: sirf naye number ko update karna aur usse theek neeche wale number ko bhool jaana.

**"Maujood hai, agla nahi" ko left ends ka interval banao, phir har right end ka ek version rakho.**
