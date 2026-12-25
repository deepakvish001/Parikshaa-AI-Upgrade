## Samasya

**Saare tests sabse kam ghanton me lagao, ek ghante me zyada se zyada `k` tests.**

```text
Input     Output
4 4 5 2   3
1 1       2 2 1 1 3
2 2
3 3
4 4
1 2
```

Paanch tests aur do sockets se kam se kam 3 ghante lagte hain, kyunki do ghanton me sirf 4 tests aate hain. Plan `2 2 1 1 3` me ghante 1, 2 aur 3 me 2, 2 aur 1 tests hain, to jawab 3 hai.

## Samasya samjho

- Sabse busy chemist ya machine ko utne ghante chahiye jitne uske tests hain.
- Sockets ko `e / k` ghante chahiye, upar round karke.
- Jawab `h` in dono me se bada number hai.

> **Note:** Wahi jodi ek se zyada baar aa sakti hai. Har baar wo alag test hai.

## Hal tak pahuncho

### Example 1: ek bhara ghanta aur ek jagah wala ghanta

`k = 2` lo. Ghante 1 me tests A1, B2 aur C3 hain, aur ghante 2 me sirf A2. Tests A1, A2, B2 ek chain banate hain jiske ghante 1, 2, 1 hain. Ise palto, to ghante 2, 1, 2 ho jaate hain. Ab dono ghanton me do tests hain.

**Kyun ye example?** Test B2 akela nahi hil sakta, kyunki machine 2 ghante 2 me busy hai. Isliye uski poori chain palatti hai. Test C3 ek test ki chain hai, use palatna bhi chalta.

### Brute force

Har test ke liye har ghanta try karo. 5 ghanton me 30 tests ke bhi bahut zyada plans hain.

### Optimal

Tests ko `h` ghanton me baanto. Naye test ke liye uske chemist ka ek khaali ghanta `p` aur machine ka ek khaali ghanta `q` lo. Agar machine `p` me busy hai, to wahan se shuru hone wali `p`/`q` chain palto. Phir balance karo: ek ghanta lo jisme `k` se zyada tests hain aur ek jisme kam. Har chain me dono hisse barabar hain ya ek ka fark hai, isliye kaafi chains me bhare ghante ka ek test zyada hai. Unhe palto jab tak ek ghante me theek `k` na ho.

## Code likho

Input padho, `planTests` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:test-hours-with-few-sockets-run]]

Time complexity O(e · (a + b + h) + h · (a + b)) hai aur extra space O((a + b) · h) hai.

Aam galti: bhare ghante ko do ghanton me kaatna. Isse `h` se zyada ghante lagte hain, jabki doosre ghanton me jagah bachi hai.

**Do matchings ko alternating chains palat kar hamesha size me barabar kiya ja sakta hai.**
