## Samasya

**Readings se nikalne wala do segments ka sabse bada farak nikalo.**

```text
Input    Output
6 4      7
1 2 4
2 3 3
4 5 2
4 6 -1
```

Pehle group ko heights 0, 4 aur 7 milti hain, to uska spread 7 hai. Doosre group ka spread sirf 3 hai, aur do groups aapas me compare nahi ho sakte.

## Samasya samjho

- Reading do segments ke beech ek link hai jis par signed step likha hai.
- Do segments tabhi compare honge jab readings ki chain unhe jode.
- Heights relative hain: poore group me ek hi number jodne se kuch nahi badalta.

> **Note:** Ek akeli reading shayad hi jawab hoti hai. Chhote steps ki lambi chain jud kar bahut bada farak bana sakti hai.

## Hal tak pahuncho

### Example 1: aisi chain jiska start beech me hai

Readings 1 se 2 par 6 aur 1 se 3 par -6 lo. Segment 1 ko 0 maano. Segment 2 6 par hai aur segment 3 -6 par. Group ka spread 12 hai, jabki koi segment start se 6 se door nahi.

**Kyun ye example?** Isse dikhta hai ki sabse unchi aur sabse neechi dono heights matter karti hain, shuruaat se doori nahi.

### Brute force

Saari readings par baar baar pass maaro aur ek height se dusri bharo. 30000 segments ki ulti di hui chain ko 30000 passes chahiye, karib 900 million steps.

### Optimal

Padosiyon ki do-tarfa list banao, ek disha me `+d` aur dusri me `-d`. Har bina height wale segment ko 0 do aur uske group ko breadth first ghoomo. Har naye segment ko padosi ki height plus step milti hai. Group ki sabse neechi aur unchi height rakho, aur saare groups me sabse bada gap lo. Heights karib 3·10^13 tak ja sakti hain, isliye 64-bit numbers lo. Weighted union-find bhi chalta hai.

## Code likho

Input padho, `widestGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:widest-known-mirror-height-gap-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: input par ek hi pass me heights bharna. Jo do groups baad me judte hain unke zero points alag reh jaate hain.

**Pata farak sirf connected group ke andar hote hain; har group me sirf maximum aur minimum matter karte hain.**
