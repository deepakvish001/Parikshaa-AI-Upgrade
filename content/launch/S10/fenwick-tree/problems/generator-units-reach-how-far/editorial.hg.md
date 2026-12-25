## Samasya

**Har plan ke liye wo sabse door wala ghar batao jise ghar l se shuru generator poori bijli de sake.**

```text
Input       Output
5 5         2
4 2 3 5 1   1
2 1 6       4
2 2 1       5
1 4 1
2 2 6
2 5 9
```

Har plan apni units se zarooratein street ke kram me ghatata hai aur pehle na fit hone wale ghar par ruk jaata hai.

## Samasya samjho

- Generator ghar `l` se shuru hota hai, ghar 1 se nahi.
- Zero zaroorat ka koi kharch nahi, to theek khatam hone ke baad wale aise ghar bhi roshan hote hain.
- Plan kuch nahi badalta; sirf type 1 messages zaroorat badalte hain.

> **Note:** Kul zaroorat 10^14 tak ja sakti hai, to 64-bit integers chahiye.

## Hal tak pahuncho

### Example 1: theek khatam hone ke baad ek zero

Zarooratein 2, 4, 1, 0, 3 hain. Ghar 2 par generator ke paas 5 units hain. Ghar 2, 4 leta hai aur 1 bachta hai. Ghar 3, 1 leta hai aur 0 bachta hai. Ghar 4 ko 0 chahiye, to use milti hai. Ghar 5 ko 3 chahiye, to jawab 4 hai.

**Kyun ye example?** Isse check hota hai ki hum sabse bada ghar lete hain, pehla nahi jahan units khatam hui.

### Brute force

Ghar l se chalo aur ghatate jao. Har plan par lambi chaal se 10^10 tak steps ho sakte hain.

### Optimal

Ghar l..r ko bijli dene ka kharch prefix(r) minus prefix(l-1) hai. To sabse bada r chahiye jahan prefix(r) zyada se zyada prefix(l-1) + s ho. Zaroorat negative nahi, isliye aise r shuru se ek block banate hain. Binary indexed tree me position at+step (step power of two, bade se chhote) par agle step gharon ka sum hota hai. Agar wo target ke bache hisse me fit hai, to wahan jao aur ghatao. Step 1 ke baad position hi jawab hai. Ye l-1 se neeche kabhi nahi, kyunki prefix(l-1) khud fit hai.

## Code likho

Input padho, `farthestHouse` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:generator-units-reach-how-far-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: us pehle ghar par ruk jaana jahan total s tak pahunchta hai. Uske baad ke zero zaroorat wale ghar bhi roshan hote hain.

**Binary indexed tree ek hi utraai me prefix dhoond sakta hai.**
