## Samasya

**Start aur jump ke wo pairs gino jo saari sightings samjhaate hain, aur sabse chhota start batao.**

```text
Input   Output
12 4    2 5
1 8
3 2
7 2
5 8
```

Pehli sighting ghatane par sirf `a` par shartein bachti hain. Sab milkar kehti hain ki `a` ka 6 se remainder 3 hai, to `a` 3 ya 9 hai. Starts 5 aur 11 hain.

## Samasya samjho

- `k_i` sighting se pehle ke ticks hain, `v_i` dekha gaya nishaan.
- Pair `s` aur `a` dono se tay hota hai.
- Sabse chhota `s` kisi bhi sahi jump ka ho sakta hai.

> **Note:** `a` pata ho to pehli sighting theek ek `s` deti hai.

## Hal tak pahuncho

### Example 1: aadha pata jump

8 nishaan wale dial par sightings (0, 3) aur (2, 7) se `2a ≡ 4 (mod 8)` milta hai, to `a` 2 ya 6 hai. Start tick 0 par dikha hai, to dono me `s = 3`: jawab `2 3`.

**Kyun ye example?** gcd 2 se divide karne par modulus 4 ho jaata hai, aur do jumps bachte hain.

### Brute force

0 se `m − 1` tak har `a` try karo. `m` 10^18 ke paas ho to ye namumkin hai.

### Optimal

`d = k_i − k_1` aur `e = v_i − v_1` lekar `a·d ≡ e (mod m)` solve karo: `gcd(d, m)` ko `e` divide karna chahiye, aur tab `a` modulo `m/gcd` tay hota hai. Inhe `a ≡ x (mod L)` me jodo; `L` hamesha `m` ko divide karta hai, to `m/L` jumps hain. Start `v_1 − a·k_1` hai. `a` ko `L` se badhane par wo `L·k_1` se khisakta hai, to saare starts modulo `gcd(L·k_1, m)` ek hi class hain.

## Code likho

Input padho, `settings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clock-hand-unknown-start-and-j-run]]

Time complexity O(n · log m) hai aur extra space O(1) hai.

Aam galti: sabse chhote jump wale start ko sabse chhota start maan lena.

**Ek unknown hatane ke liye ghatao, phir dekho doosra kya kya allow karta hai.**
