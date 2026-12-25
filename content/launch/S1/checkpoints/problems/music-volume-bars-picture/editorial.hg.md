## Samasya

**Har volume ke liye symbols ki bar print karo, aur khamoshi ke liye dash.**

```text
Input     Output
4         ###
3 0 5 1   -
          #####
          #
```

Volumes 3, 0, 5 aur 1 hain. Lines hain teen symbols, ek dash, paanch symbols aur ek symbol.

## Samasya samjho

- `n` moments ki ginti hai.
- Har `h` output ki ek line banata hai.
- Khamoshi `-` se dikhti hai, khaali line se nahi.

> **Note:** Lines ki ginti hamesha `n` hoti hai.

## Hal tak pahuncho

### Example 1: ek chhoti beat

Volumes 2, 4, 0 lo. Pehli line `##` hai. Doosri `####` hai. Teesra volume zero hai, to line `-` hai. Teen moments se usi kram me teen lines.

**Kyun ye example?** Aakhri me ek khamosh moment hai, jo aasani se chhoot jaata hai.

### Brute force

Andar wale loop se har `#` ek-ek karke likho, phir line khatam karo. Ye sahi aur saaf hai, aur string ke shortcut ke bina aise hi karoge.

### Optimal

Loop `n` baar chalao. Har baar ek volume padho. Zero ho to `-` print karo. Warna ek line me utne `#` print karo. Bahar wala loop rows banata hai aur andar wala loop, ya repeat, ek row ke symbols.

## Code likho

Input padho, `drawBars` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:music-volume-bars-picture-run]]

Time complexity O(total volume) hai aur extra space O(1) hai.

Aam galti: zero ke liye khaali line print karna, ya `h` se ek step aage loop chalakar ek `#` zyada banana.

**Ek value se ek row banti hai.**
