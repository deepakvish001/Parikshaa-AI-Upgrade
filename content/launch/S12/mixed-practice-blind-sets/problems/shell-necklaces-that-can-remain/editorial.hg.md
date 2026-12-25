## Samasya

**Barabar padosi jodiyan kitni bhi baar hatane ke baad bach sakne wali alag strings gino.**

```text
Input   Output
aabaa   4
```

aabaa me a ki dono jodiyan hatao ya na hatao, aur b ka koi saathi nahi, to 4 strings.

## Samasya samjho

- Rakhe hue letters apne kram me rehte hain.
- Do rakhe letters ke beech, pehle se pehle aur aakhri ke baad wale letters ko khud gayab hona padta hai.
- Sab gayab ho sake to khaali string bhi gini jaati hai.

> **Note:** Alag-alag removals se same string bach sakti hai, isliye removals ginne par jawab zyada aata hai.

## Hal tak pahuncho

### Example 1: chhupi hui jodi

cabbac me pehle bb jaata hai to caac, phir aa jaata hai to cc, phir cc bhi. Nateeje cabbac, caac, cc aur khaali string hain: 4.

**Kyun ye example?** Isse dikhta hai ki ek removal agle ka raasta kholta hai, to block andar se bahar gayab hota hai.

### Brute force

Har removal har kram me lagao aur strings store karo. Strings ki ginti exponential badhti hai.

### Optimal

s ko stack ke saath padho: letter top ke barabar ho to pop, warna push. Block tabhi gayab hota hai jab uske pehle aur baad ka stack same ho. To har stack content ko trie se ek number do. String w bach sakti hai agar uske letters aise chune ja sakein ki har gap same stack state se shuru aur khatam ho. Har agla letter sabse pehli aisi jagah se chuno; isse koi string nahi chhootti aur chunav unique ho jaata hai. Phir right se, jagah i ki ginti har letter ke liye (i ki state, letter) par rakhi value ka sum hai, aur i ki state final state ke barabar ho to plus 1. Har step me ek hi value badalti hai, to har state ka sum rakho.

## Code likho

Input padho, `countNecklaces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shell-necklaces-that-can-remai-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: gap ko letters gin kar check karna. abab me har letter even hai, phir bhi kuch nahi hatta.

**Cancel hone wali jodiyon me stack state hi prefix ki poori kahani hai.**
