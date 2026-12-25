## Samasya

**Pipe tukdon ki row ko m strings me baanto aur har ek ko sabse kam kharche me weld karo.**

```text
Input     Output
4 2       12
4 1 3 6
```

Strings 4 1 3 aur 6 hain. Akele tukde 6 ka kharcha nahi, aur 4 1 3 me ek weld 4 ka aur agla 8 ka hai.

## Samasya samjho

- String padosi tukdon ka block hai.
- Weld ka kharcha naye hisse ki length hai, to jaldi weld hue lambe tukde baar baar gine jaate hain.
- `m = n` ho to kuch weld nahi hota.

> **Note:** Cut ki jagah aur welding ka kram saath saath chune jaate hain.

## Hal tak pahuncho

### Example 1: paanch tukdon se do strings

Lengths 2, 2, 8, 1, 1 aur do strings lo. Doosre tukde ke baad kaato. Pehli string 4 ki. Doosri me 1 aur 1 ko 2 me weld karo, phir 8 ko jodo 10 me. Total 16.

**Kyun ye example?** Isse dikhta hai ki best cut barabar strings dena zaroori nahi.

### Brute force

Har block har tareeke se hal karo aur har count ke liye har aakhri cut try karo. 1200 tukdon par ye sainkdon million steps hain.

### Optimal

Pehle har block ki sabse sasti welding ek interval table se nikaalo. i..j ka best aakhri weld, i..j-1 aur i+1..j ke beech hota hai, to ye O(n^2) hai. Phir `best[t][j]` pehle j tukdon se t strings banane ka sabse sasta tareeka hai. Block ke kharche wahi acchi property rakhte hain, to (t, j) ka best aakhri cut, (t-1, j) aur (t, j+1) wale cuts ke beech hota hai. j ko bade se chhote bharo. Saari searches milkar O(n^2) leti hain.

## Code likho

Input padho, `leastWelding` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:weld-pipe-pieces-for-wells-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: sabse saste padosiyon ko tab tak weld karna jab tak m hisse bachein. Ye aksar best nahi hota.

**Quadrangle inequality wali table doosri table ka cost ban sakti hai, aur wo bhi wahi property rakhti hai.**
