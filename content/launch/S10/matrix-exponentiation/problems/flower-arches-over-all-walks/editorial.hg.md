## Samasya

**`s` se `t` tak theek `L` raaston ki saari sair me darwaze wale raaste jodo.**

```text
Input       Output
3 4 3 1 3   3
1 1 0
1 2 1
2 3 0
3 3 1
```

Fountain 1 se 3 tak 3 raaston ki sirf do sair hain. Wo 1 aur 2 darwaze paar karti hain, to total 3.

## Samasya samjho

- Ek hi sire wale raaste alag raaste hain aur alag sair dete hain.
- Darwaza har baar paar karne par gina jaata hai.
- `L` 10^18 ho sakta hai, jabki `n` zyada se zyada 40 hai.

> **Note:** Sair ke do tukdon me har pehla tukda har doosre tukde ke saath judta hai.

## Hal tak pahuncho

### Example 1: wahan jaane ke raaste, wapas ek

1 se 2 tak darwaze wala raasta hai aur 2 se 1 tak saada. 1 se 1 tak 4 raaston ki sirf ek sair do chakkar lagati hai aur 2 darwaze paar karti hai.

**Kyun ye example?** Isse dikhta hai ki har chakkar me wahi darwaza dobara gina jaata hai.

### Brute force

Ek baar me ek raasta chalo, har fountain par ginti aur total rakho. Ye `O(L · m)` hai aur 10^18 tak nahi pahunchta.

### Optimal

`A` sair ginta hai aur `D` har jode ke beech unke total darwaze. Do tukde jodo: ginti `A1·A2` hai. Judi sair me dono tukdon ke darwaze hain, to total `A1·D2 + D1·A2` hai. Ye niyam associative hai, to ek raaste wali jodi ko square karo aur `L` ke bits ki powers ek shuruaati row par lagao.

## Code likho

Input padho, `totalArches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flower-arches-over-all-walks-run]]

Time complexity O(n^3 · log L) hai aur extra space O(n^2) hai.

Aam galti: square ke liye `2·A·D` likhna. `A·D` aur `D·A` aam taur par alag hote hain.

**Sair par jod chahiye to ginti aur jod saath le chalo.**
