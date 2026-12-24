## Samasya

**Dibbon ke sizes se, har ek jitni baar chaho, theek `x` banao aur dibbe sabse kam rakho.**

```text
Input     Output
4 10      2
6 1 5 9
```

5 + 5 = 10 me 2 dibbe lagte hain. Koi ek dibba 10 ka nahi hai, isliye 2 best hai.

## Samasya samjho

- Ginti theek `x` honi chahiye, zyada nahi.
- Ek kism ka dibba kai baar le sakte ho.
- Jab koi bhi mix `x` na de, to -1 print karo.

> **Note:** Kuch totals bante hi nahi, isliye table me impossible dikhane wali value chahiye.

## Hal tak pahuncho

### Example 1: 13 diyon ke liye 3 aur 7 ke dibbe

Count 0 ke liye 0 dibbe. Size 3 se counts 3, 6, 9 aur 12 ko 1, 2, 3 aur 4 dibbe milte hain. Size 7 jodo: count 7 ko 1, count 10 ko 2 (7 + 3), aur count 13 ko `fewest[6] + 1` = 3, kyunki 7 + 3 + 3 = 13.

**Kyun ye example?** 7 ke do dibbe zyada ho jaate hain, aur 7 ke ek dibbe ke baad 3 ke do dibbe lagte hain.

### Brute force

1 dibbe se banne wale saare totals banao, phir 2 se, aur aage. Sets bade hote hi kaam bahut tezi se badhta hai.

### Optimal

`fewest[c]` ko theek `c` diyon ke sabse kam dibbe maano. `fewest[0]` ko 0 aur baaki ko badi value do. Har size `s` ke liye `c` ko `s` se `x` tak seedha chalao aur `fewest[c]` aur `fewest[c - s] + 1` me se chhota rakho. `x` par badi value bachi ho to -1.

## Code likho

Input padho, `fewestBoxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-diya-boxes-exact-run]]

Time complexity O(n · x) hai aur extra space O(x) hai.

Aam galti: hamesha fit hone wala sabse bada dibba lena. Size 5 aur 3 aur `x = 9` par ye 4 diye bacha kar atak jaata hai, jabki 3 + 3 + 3 chalta hai.

**Sabse kam pieces ke liye har aakhri piece try karo aur sabse chhota rakho.**
