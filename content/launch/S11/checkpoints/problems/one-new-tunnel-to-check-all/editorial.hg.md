## Samasya

**Pools ke wo pairs gino jinki nayi tunnel se saari tunnels ki ek dive mumkin ho.**

```text
Input   Output
6 4     9
1 2
2 3
3 4
4 5
```

Tunnels 1 se 5 tak ek path banati hain aur pool 6 alag hai. Nayi tunnel ka kam se kam ek sira odd hona chahiye, aur wo sirf bina tunnel wale pools par nahi ho sakti. 9 pairs bachte hain.

## Samasya samjho

- Har tunnel ek baar wali dive graph ka Euler path hai.
- Wo tab hota hai jab saari tunnels ek tukde me hon aur zyada se zyada 2 pools me tunnels ki ginti odd ho.
- Bina tunnel wale pools tak pahunchna zaroori nahi, jab tak nayi tunnel wahan na ho.

> **Note:** Jawab karib 5 billion ho sakta hai, to 64 bit lo.

## Hal tak pahuncho

### Example 1: do alag tunnels

Tunnels 1-2 aur 3-4 lo. Do tukde aur chaar odd pools hain. Nayi tunnel ko tukde jodne hain aur do odd pools hatane hain, to dono sire odd: 2 guna 2 yaani 4 pairs.

**Kyun ye example?** Dono shartein ek saath lagti hain.

### Brute force

Har pair try karo, tunnel jodo aur graph test karo. Ye karib 5 billion graph searches hain.

### Optimal

Tunnels wale tukde aur odd pools gino. Koi tukda na ho to har pair chalta hai. 2 se zyada tukde ya 4 se zyada odd pools ho to kuch nahi chalta. Ek tukde me pair do bina tunnel wale pools ka na ho; 2 odd pools par kam se kam ek sira odd ho, aur 4 par dono. Do tukdon me sire alag tukdon me hon; 2 odd pools par kam se kam ek odd, aur 4 par dono odd. Har case sizes ka ek formula hai.

## Code likho

Input padho, `countNewTunnels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-new-tunnel-to-check-all-run]]

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: Ye bhoolna ki do bina tunnel wale pools aapas me jud kar naya tukda banate hain.

**Ek naya edge do parity badalta hai aur zyada se zyada do tukde jodta hai.**
