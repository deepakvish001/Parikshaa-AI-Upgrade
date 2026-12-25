## Samasya

**`s` se `t` tak theek `L` raaston ki wo sair gino jo plot `w` par kam se kam ek baar khadi ho.**

```text
Input         Output
3 4 4 1 1 3   3
1 2
2 1
1 3
3 1
```

Plot 1 se 4 chaal me wapas plot 1 tak 4 sair hain. Sirf ek kabhi plot 3 nahi jaati, to 3 achhi hain.

## Samasya samjho

- Sair raaston ki list hai, to ek hi sire wale do raaste do alag sair dete hain.
- Shuruaat ya ant me kuen ko chhoona bhi gina jaata hai.
- `L` itna bada ho sakta hai ki ek-ek kadam chalna namumkin hai.

> **Note:** Raaston ki matrix ki `L` power ka entry `(i, j)`, `i` se `j` tak `L` raaston wali sair ki ginti hai.

## Hal tak pahuncho

### Example 1: ek loop aur ek side plot

Plot 1 par ek loop hai, aur 1 se 2 aur 2 se 1 ke raaste hain. 1 se 2 chaal me wapas 1 tak do sair hain, aur plot 2 wale kuen ko sirf 2 se guzarne wali chhooti hai.

**Kyun ye example?** Isse ghatana dikhta hai: saari sair, phir door rehne wali.

### Brute force

Ek baar me ek raasta chalo aur yaad rakho ki kuan dikha ya nahi. Iski cost `O(L · m)` hai, `L` 10^18 ke paas ho to namumkin.

### Optimal

Raaston ki ginti ki matrix banao aur squaring se `L` power lo. Ek doosri matrix banao jisme `w` ki row aur column zero hon, taaki koi sair kuen ko na chhoo sake, aur wahi power lo. Dono entries ghatao aur remainder lene se pehle modulus jodo.

## Code likho

Input padho, `countWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:evening-walks-past-the-well-run]]

Time complexity O(n^3 · log L) hai aur extra space O(n^2) hai.

Aam galti: sirf kuen se nikalne wale raaste hatana. Sair phir bhi wahan khatam ho sakti hai.

**Kam se kam ek baar ke liye, sab gino aur kabhi nahi wale hata do.**
