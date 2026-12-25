## Samasya

**Length `k` ke sabse kamaau non-overlapping teen blocks ke start batao.**

```text
Input               Output
9 2                 1 5 8
4 9 1 1 8 8 1 9 4
```

Block sums 13, 10, 2, 9, 16, 9, 10 aur 13 hain. 16 wale beech ke block ke dono taraf 13 hai, to total 42 hai.

## Samasya samjho

- Har block me theek `k` plots hain, isliye block uske start se pehchaana jaata hai.
- Block ek doosre ko chhoo sakte hain, par koi plot share nahi kar sakte.
- Tie me pehle pehla start, phir doosra, phir teesra milaaya jaata hai.

> **Note:** Teen blocks ka jod 8 · 10^10 tak ja sakta hai, to 64 bits chahiye.

## Hal tak pahuncho

### Example 1: ek plot wale block

`k` = 1 lo aur plots 2, 7, 3, 7, 4. Beech plot 2 par ho to total 2 + 7 + 7 = 16. Beech plot 3 par ho to 7 + 3 + 7 = 17. Beech plot 4 par ho to 7 + 7 + 4 = 18, to start 2, 4 aur 5 hain.

**Kyun ye example?** Sabse bada block hamesha jawab ke beech me nahi hota, isliye har middle aazmana padta hai.

### Brute force

Saare non-overlapping start ke triples aazmao. 80000 plots par ye karib 10^14 triples hain, jo khatam nahi ho sakte.

### Optimal

Block sums ka array `w` banao. Beech ka start `mid` tay hote hi left aur right block ek doosre par asar nahi karte. `left[i]` rakho, yaani `i` tak ka best start, jo sirf strictly bade sum par badle, aur `right[i]`, yaani `i` se aage ka best, jo barabar sum par bhi badle. Dono sabse pehla block rakhte hain. Phir har `mid` ek baar check karo aur jawab sirf strictly bade total par badlo.

## Code likho

Input padho, `bestBlocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-three-mela-plot-blocks-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Right side bharte waqt `>` lagana, jisse barabar walon me baad wala block reh jaata hai.

**Beech wala hissa tay karo, aur dono taraf ka best pehle se nikaal lo.**
