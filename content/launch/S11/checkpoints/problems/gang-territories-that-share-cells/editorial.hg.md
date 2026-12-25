## Samasya

**Gang territories ke wo pairs gino jo cell share karte hain; territory members ko jodne wala sabse chhota connected hissa hai.**

```text
Input   Output
7 4     2
1 2
2 3
3 4
2 5
5 6
3 7
2 1 4
2 5 6
2 2 6
1 7
```

Gang 3, gang 1 aur 2 se milta hai. Kisi aur pair ka common cell nahi, to jawab 2 hai.

## Samasya samjho

- Territory me raaste ke cells bhi hain, sirf member cells nahi.
- Do gangs kai cells share karein tab bhi ek baar gine jate hain.
- Ek member ka territory ek cell ka hai.

> **Note:** Tree ko cell 1 par root karo. Connected hisse ka theek ek sabse uncha cell hota hai.

## Hal tak pahuncho

### Example 1: paanch cells ki chain

Chain 1-2-3-4-5 me gangs {2,5} aur {1,3} lo. Unke top cells 2 aur 1 hain. Cell 2 doosre territory me hai, to wo milte hain.

**Kyun ye example?** Isse dikhta hai ki neeche wala top dekhna kaafi hai.

### Brute force

Har territory banao aur har pair milao. 10^5 gangs par ye karib 5 billion pairs hain.

### Optimal

Do connected hisse milein to common hisse ka ek sabse uncha cell hota hai, aur wo dono me se ek ka top hota hai. To har top par gino kitne territories use cover karte hain. Ek territory mark karne ke liye members ko visit order me sort karo, har par 1 jodo, padosiyon ke common ancestor par 1 ghatao, aur top ke parent par 1. Subtree sums cover counts dete hain. Har gang ke liye cover[top] − 1 jodo. Same top wale do gangs do baar gine gaye, to har cell par t(t−1)/2 ghatao.

## Code likho

Input padho, `clashingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gang-territories-that-share-ce-run]]

Time complexity O((n + S) log n), S is the total gang size hai aur extra space O(n) hai.

Aam galti: same top cell wale pairs ko bhool kar do baar ginna.

**Har milne wale pair ko ek cell par gino: unke common hisse ke upar wale sire par.**
