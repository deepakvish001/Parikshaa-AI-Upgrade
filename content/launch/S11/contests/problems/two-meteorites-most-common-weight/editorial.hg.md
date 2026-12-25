## Samasya

**Do tukdon ka wo total batao jo sabse zyada jodiyan deti hain, aur kitni jodiyan.**

```text
Input       Output
5           5 4
2 3 2 4 3
```

Wazan do 2, do 3 aur ek 4 hain. Total 5 ke 2 × 2 = 4 jodiyan hain. Total 6 ke 2 jodiyan 2 aur 4 se aur 1 jodi 3 aur 3 se hai. Koi total 4 ko nahi harata.

## Samasya samjho

- Jodi me do alag tukde hote hain, to same wazan bhi alag-alag gine jaate hain.
- Saare wazan ka jod chhota hai, chahe tukde bahut ho.
- Jodiyon ki ginti 10^10 ke paas ja sakti hai, jiske liye 64-bit integer chahiye.

> **Note:** Same wazan ke tukde aapas me badle ja sakte hain. Sirf ye matter karta hai ki har wazan ke kitne tukde hain.

## Hal tak pahuncho

### Example 1: bahut saare halke tukde aur kuch bhaari

Wazan 1, 1, 1, 2, 2 lo. Teen 1 hain aur do 2. Total 2 ki 3 × 2 / 2 = 3 jodiyan. Total 3 ki 3 × 2 = 6 jodiyan. Total 4 ki 1 jodi. Jawab 3 hai, 6 jodiyon ke saath.

**Kyun ye example?** Isme dono formule dikhte hain: same wazan wala aur alag wazan wala.

### Brute force

Har tukdon ki jodi try karne me 2·10^5 tukdon par lagbhag 2·10^10 steps lagte hain, jo bahut slow hai.

### Optimal

Alag-alag wazanon ka jod zyada se zyada 400000 hai. Agar wo d hain, to unka jod kam se kam d(d+1)/2 hai, to d 900 se kam hai. Har wazan gino. Alag wazanon ki har jodi ke total me counts ka product jodo. Ek wazan khud ke saath ho to c(c-1)/2 jodo. Ye lagbhag 400000 wazan jodiyan hain. Phir totals ko chhote se bade dekho aur pehla best rakho.

## Code likho

Input padho, `commonWeight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-meteorites-most-common-wei-run]]

Time complexity O(n + S), S is the sum of all weights hai aur extra space O(S) hai.

Aam galti: jodiyon ki ginti 32-bit integer me rakhna, ya tukde ko khud ka partner ginna.

**Chhota total matlab alag values kam.**
