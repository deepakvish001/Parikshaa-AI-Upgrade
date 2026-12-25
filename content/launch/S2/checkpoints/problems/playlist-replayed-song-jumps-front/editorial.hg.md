## Samasya

**Har replay playlist par lagao aur aakhri kram print karo.**

```text
Input   Output
4 2     4 3 1 2
3 4
```

Pehla press position 3 se gaana 3 uthata hai, to 3 1 2 4 banta hai. Doosra position 4 se gaana 4 uthata hai, to 4 3 1 2.

## Samasya samjho

- `k` abhi ki list me position hai, 1 se gini hui.
- Sirf chune gaane ke upar wale gaane hilte hain.
- List me hamesha wahi `n` gaane rehte hain.

> **Note:** Position `k` array me index `k - 1` hai.

## Hal tak pahuncho

### Example 1: teen gaane

1 2 3 se shuru karo. Position 2 replay karo: gaana 2 upar jaata hai, 2 1 3. Position 3 replay karo: gaana 3 upar jaata hai, 3 2 1.

**Kyun ye example?** Doosra press badli hui list par hota hai, to position aur gaane ka number alag hain.

### Brute force

Har press ke baad chune gaane ko pehle aur baaki ko baad me rakh kar nayi list banao. Har press O(n) hai, par har baar nayi list banti hai.

### Optimal

Index k - 1 wala gaana save karo. Us index se 1 tak har jagah par baayi value copy karo. Saved gaana index 0 par rakho. n = 100 aur q = 1000 par zyada se zyada 100000 copies.

## Code likho

Input padho, `replaySongs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:playlist-replayed-song-jumps-f-run]]

Time complexity O(q · n) hai aur extra space O(n) hai.

Aam galti: index 1 se aage ki taraf shift karna, jisse top wala gaana har jagah copy ho jaata hai.

**Right me shift karna ho to right end se shuru karo.**
