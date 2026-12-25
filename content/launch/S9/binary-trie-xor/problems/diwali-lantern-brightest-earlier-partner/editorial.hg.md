## Samasya

**Har lantern ke liye pehle wale codes ke saath sabse bada XOR aur use dene wali lanterns ki ginti batao.**

```text
Input     Output
4         -1 0
5 2 7 2   7 1
          5 1
          7 1
```

Aakhri code 2 ka 5, 2 aur 7 se XOR 7, 0 aur 5 hai. Sabse bada 7 hai, ek lantern se.

## Samasya samjho

- Sirf pehle jali lanterns partner ban sakti hain.
- Same codes alag alag gine jaate hain.
- Chamak 0 ek asli jawab hai, pehli lantern ke `-1 0` se alag.

> **Note:** Codes 2^30 se chhote hain, to har code 30 bits ka padho.

## Hal tak pahuncho

### Example 1: teen bit ke teen codes

Tree me 6, 6 aur 1 hain. Naya code 2 hai, bits me 010. Pehle use 1 chahiye: 6 yani 110 hai, to wahan jao. Phir 0 chahiye, par sirf 1 hai. Phir 1 chahiye, par 6 me 0 hai. Chamak 4 hai, aur us leaf par do lanterns hain.

**Kyun ye example?** Isme ek bit ki ichha poori nahi hoti, aur ek leaf par do same codes hain.

### Brute force

Har lantern ka har pehle wali se XOR karo. 50000 lanterns par ek billion se zyada steps.

### Optimal

Chamak ka ooncha bit neeche ke saare bits se bhi bada hai, to upar se faisla karo. Pehle wale codes ko aise tree me rakho jisme har level ek bit hai. Har level par ulta bit wala child ho to udhar jao, warna same bit par. Har node usse guzarne wale codes ginta hai, to leaf batata hai ki is best partner code wali kitni lanterns hain. Sabse bada XOR sirf ek code deta hai, to koi doosra leaf barabari nahi karta. Phir naya code daalo.

## Code likho

Input padho, `brightestPartners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:diwali-lantern-brightest-earli-run]]

Time complexity O(30 n) hai aur extra space O(30 n) hai.

Aam galti: sirf ye yaad rakhna ki kaunse codes hain. Codes repeat hon to partners ki ginti galat ho jaati hai.

**Counts wali bits ki trie best value bhi batati hai aur kitne use paate hain ye bhi.**
