## Samasya

**Har corridor ko direction do taaki har door par out aur in me zyada se zyada 1 ka farak ho.**

```text
Input   Output
4 4     <<<>
1 2
2 3
3 1
3 4
```

Walk triangle ghoomta hai aur door 4 tak jaata hai. Door 1 aur 2 balanced hain, door 3 par ek zyada bahar, aur door 4 par ek zyada andar.

## Samasya samjho

- Even corridors wala door bilkul balanced hona chahiye.
- Odd wale door par farak theek 1 rahega.
- Odd doors ki ginti even hoti hai, aur map kai tukdon me ho sakta hai.

> **Note:** Odd doors par 1 ka farak sabse achha mumkin hai.

## Hal tak pahuncho

### Example 1: ek mudi hui line aur ek branch

Corridors `1 2`, `2 3`, `2 4`. Doors 1, 2, 3, 4 sab odd hain, to har ek spare door 0 se judta hai. Ek loop 0, 1, 2, 3, 0 hai aur agla 0, 4, 2, 0. Spare corridors hata do to door 2 par 1 se ek andar, 4 se ek andar aur 3 ko ek bahar.

**Kyun ye example?** Isse dikhta hai ki spare corridors hataye ja sakte hain aur har door zyada se zyada ek khota hai.

### Brute force

Saare 2^m chunav try karo. Abhi ke balance se ek ek corridor tay karna fast hai par galat, kyunki baad ka corridor do ek hi taraf jhuke doors ko jod sakta hai.

### Optimal

Spare door 0 jodo jo har odd door se juda ho. Ab har degree even hai, to unused corridors par walk wahin atak sakta hai jahan se shuru hua. Jis door par unused corridors bache hain wahan se walk shuru karo aur chalne ki direction do: har loop sab doors balanced rakhta hai. Har odd door ka theek ek spare corridor hai, use hatane par farak 1 bachta hai. Har door ka ek pointer used corridors chhodta hai, to O(n + m).

## Code likho

Input padho, `orientCorridors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-way-backstage-corridors-in-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: spare door ke bina trails chalna, ya bheed wale door ki list har baar shuru se dekhna.

**Har degree even banao, loops chalo, phir extra edges phenk do.**
