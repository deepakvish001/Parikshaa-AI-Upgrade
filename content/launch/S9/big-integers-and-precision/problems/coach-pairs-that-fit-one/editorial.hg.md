## Samasya

**Aise fraction pairs gino jinka jod 1 se zyada nahi.**

```text
Input   Output
5       6
1 2
1 3
2 3
3 4
1 5
```

Sort karne par fractions 1/5, 1/3, 1/2, 2/3, 3/4 hain. Pehla 4 pairs deta hai aur doosra 2, to jawab 6 hai.

## Samasya samjho

- Coach `i` fraction `a[i] / b[i]` hai, 0 aur 1 ke beech.
- Theek 1 wala jod gina jaata hai.
- Pair me do alag coach hote hain, chahe fractions ek jaise dikhein.

> **Note:** `10^18` ke aas-paas bottom wale do fractions me fark lagbhag `10^-36` ka ho sakta hai. Koi floating type use nahi dekh sakta.

## Hal tak pahuncho

### Example 1: chaar aasaan coach

1/4, 1/2, 3/4, 7/8 lo. Sire 1/4 aur 7/8 ka jod 1 se zyada hai, to 7/8 hata do. Phir 1/4 aur 3/4 theek 1 banate hain, to 1/4 us sire tak ke dono coach ke saath fit hai: 2 pairs. Phir 1/2 aur 3/4 zyada hain. Jawab 2 hai.

**Kyun ye example?** Ek hi walk me dono chaal dikhti hain: sabse bhare coach ko hatana, aur ek saath kai pairs ginna.

### Brute force

Har pair ko poore numbers se check karo. Sahi hai, par 20000 coach se 200 million pairs bante hain.

### Optimal

Fraction se sort karo, `p × s` ko `r × q` se compare karke. Har sire par ek pointer rakho. Test `p/q + r/s ≤ 1` ban jaata hai `p × s ≤ (s − r) × q`, dono taraf zyada se zyada `10^36`, jo `__int128` me aa jaata hai. Sach ho to neeche wala coach upar wale tak sabke saath fit hai, to `high − low` jodo aur upar badho. Nahi to upar wala coach bache kisi ke saath fit nahi, to neeche aao. Java me `Math.multiplyHigh` se compare karo; Python aur JavaScript me big integer hai.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coach-pairs-that-fit-one-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `double` ya `long double` me divide karke jodna, jisse 1 se zara upar wale jod pass ho jaate hain.

**Fractions ko cross multiply karke compare karo, itne wide type me ki product aa jaye.**
