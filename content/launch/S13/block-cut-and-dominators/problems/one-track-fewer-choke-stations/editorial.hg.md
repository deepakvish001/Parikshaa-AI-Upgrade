## Samasya

**Zyada se zyada ek track jodo taaki choke stations ka total load sabse chhota ho.**

```text
Input         Output
6 6           0
5 4 7 6 3 8
1 2
2 3
3 1
3 4
4 5
5 6
```

Ring 1, 2, 3 aur line 3, 4, 5, 6 station 3 par milti hain. 3, 4 ya 5 band ho to metro toot jaati hai. 1 se 6 ka track teeno se guzarti ek badi ring bana deta hai, to risk 0 hai.

## Samasya samjho

- `w[i]` tabhi ginta hai jab station `i` choke station ho.
- Metro shuru se connected hai, isliye naya track risk kabhi nahi badhata.
- Jawab total risk minus wo sabse bada load hai jo ek track theek kar sakta hai.

> **Note:** **Block** wo sabse bada hissa hai jiske andar apna koi choke station nahi. Do stations ke beech ka akela track bhi block ho sakta hai.

## Hal tak pahuncho

### Example 1: beech ka station aur teen arms

5 stations lo, tracks 1-2, 2-3, 2-4, 4-5 aur loads 1, 9, 1, 4, 1. Station 2 aur 4 choke stations hain, risk 13. 2 par teen blocks milte hain, 4 par do. Track 1-5 station 4 ko theek karta hai par 2 ko nahi, kyunki 3 ab bhi 2 par latka hai. Jawab 9 hai.

**Kyun ye example?** Dono choke stations 1 se 5 ke path ke andar hain, phir bhi ek hi theek hota hai.

### Brute force

Har jodi ko naya track maano aur baari baari har station band karo. 30000 stations me pehle check se pehle hi karib 450 million jodiyan hain.

### Optimal

Blocks aur choke stations ek tree banate hain. Do stations ke beech naya track unke path ke saare blocks ko pighla kar ek kar deta hai. Path ke andar ka choke station ek block khota hai, isliye wo tabhi theek hota hai jab us par theek do blocks the. Aise stations ko weight `w[i]` do, baaki sabko 0, aur sabse bhaari path nikaalo: har station aur block ke neeche ka best arm rakho, aur jahan milte hain wahan do best arms jodo.

## Code likho

Input padho, `leastRisk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-track-fewer-choke-stations-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: path ke har choke station ko weight de dena. Teen blocks wala station ab bhi unme se do ko alag karta hai.

**Ek naya edge block-cut tree ka ek path hai, aur wo apne andar ke har vertex se ek block kam karta hai.**
