## Samasya

**Sum wale triangle ki ek tile padho jiske dono kinaron par diye hue numbers hain.**

```text
Input       Output
5 2         27
2 1 3 4 7
5 1 2 6 3
```

Sample 1 ki wall banao to row 4 hai 4, 11, 16, 10, 6. Row 5 ki tile 2 = 11 + 16 = 27.

## Samasya samjho

- Edge tiles input se tay hain; sirf andar wali tiles sum hain.
- Aakhri tile edge values ka mel hai, har ek kuch baar gini hui.
- `k` 0 ya `n` ho to tile khud edge par hai, seedha padh lo.

> **Note:** Pascal's rule kehta hai `C(a, b) = C(a−1, b−1) + C(a−1, b)`. Wall bhi yahi rule lagati hai, isliye raaste binomial se gine jaate hain.

## Hal tak pahuncho

### Example 1: akeli ek value

4 rows ki wall me sirf `left[1]` 1 rakho. Wo row 2 ki tile 1 ko jaata hai. Wahan se row 4 ki tile 2 tak do raaste hain, to us tile par 2 hai, yaani `C(2, 1)`.

**Kyun ye example?** Ek hi nonzero value ho to raaston ki ginti tile par seedhi dikhti hai.

### Brute force

Har row upar wali row se banao. Lagbhag n²/2 jod lagte hain, n = 100000 par 5 billion, bahut slow.

### Optimal

Sum linear hai, to har edge value ko alag socho. Row `i` ki tile 0 sirf row `i + 1` ki tile 1 ko deti hai, kyunki edge par neeche wali tile tay hai. `(i+1, 1)` se `(n, k)` tak `n − i − 1` kadam hain, jinme `k − 1` right: `C(n − i − 1, k − 1)` raaste. Right edge ke liye shuruaat `(i+1, i)` hai, to `C(n − i − 1, k − i)`. Factorials pehle se bana kar sab jod do.

## Code likho

Input padho, `wallTile` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-tile-wall-own-edges-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: edge tile se hi raaste `C(n − i, k)` ginna, jisme kinare par chalne wale raaste bhi gin jaate hain.

**Rule jab sum ho, to poochho ki har shuruaati value kitni baar gini jaati hai.**
