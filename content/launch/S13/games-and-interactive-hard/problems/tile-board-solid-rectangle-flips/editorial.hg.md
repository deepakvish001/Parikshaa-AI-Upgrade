## Samasya

**Un rectangles ko gino jinhe pehla khiladi palat kar pakka jeet sakta hai.**

```text
Input   Output
3 4     2
..##
...#
...#
```

Chaar black tiles ki values 1, 4, 8 aur 4 hain, milkar 1 XOR 4 XOR 8 XOR 4 = 9. Do rectangles ise 0 karte hain: row 2 me columns 2 se 4, aur rows 1 se 3 me columns 2 se 4.

## Samasya samjho

- Sirf bottom right tile ka black hona zaroori hai; baaki kisi bhi rang ki ho sakti hain.
- Rectangle ki saari tiles palatti hain, sirf corners nahi.
- Ginti pehli chaalon ki hai, poore games ki nahi.

> **Note:** Game khatam hota hai kyunki padhne ke kram me aakhri badli hui tile hamesha black se white hoti hai.

## Hal tak pahuncho

### Example 1: sirf ek row

Ek row lo jisme sirf column 2 ki tile black hai. Tum column 2 se 2 palat kar kuch nahi chhodte, ya column 1 se 2 palat kar column 1 me black tile chhodte ho, jiski value 1 hai. To column 2 ki value 2 hai. Column 3 ki value phir 1 hai.

**Kyun ye example?** Isse pattern dikhta hai 1, 2, 1, 4, 1, 2, 1, 8: column number me do ki sabse badi power.

### Brute force

Values definition se nikaalo aur saare rectangles try karo. 255 guna 255 ke bhare board par ye karib ek billion rectangles hain.

### Optimal

Rectangle ek row tukda aur ek column tukda milkar banta hai. Aise do games ke liye tile ki value dono line values ka nim product hai. `T` saari black tiles ka XOR hai. Jo chaal rows ko `p` se aur columns ko `q` se badalti hai wo board ko `p` aur `q` ke nim product se badalti hai, to wo tabhi jeetti hai jab ye product `T` ho. Line values `1..x` ka XOR `x` ka Gray code hai, to `s` ke baad `x` tak ka tukda `gray(x) ^ gray(s)` deta hai. Saari shuruaatein alag numbers deti hain. 256 se chhote nim numbers ek field banate hain, to har `p` ka ek hi `q` hai, aur `q` ki zyada se zyada ek shuruaat.

## Code likho

Input padho, `winningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tile-board-solid-rectangle-fli-run]]

Time complexity O(h² · w) hai aur extra space O(h · w) hai.

Aam galti: values ko normal tareeke se multiply karna. Nim me 2 guna 2, 3 hota hai.

**Rows aur columns par chalne wale do games nim multiplication se judte hain, aur field me divide kar sakte ho.**
