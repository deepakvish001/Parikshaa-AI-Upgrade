## Samasya

**Batao ki flown kya plan hi hai jo kahin aur se shuru hua, seedha ya ulta udaya gaya, aur kis checkpoint se.**

```text
Input   Output
LLSRS   B 1
RRSLS
```

Forward fail hota hai. Checkpoint 1 se backward, order 1, 0, 4, 3, 2 me badle hue letters R, R, S, L, S hain.

## Samasya samjho

- `k` se forward udaan `plan` ko `k` se gol ghoom kar padhti hai.
- Backward udaan `plan` ko `k` se neeche ki taraf padhti hai, `L` aur `R` badal kar.
- Forward jawab pehle aate hain, phir sabse chhota `k`.

> **Note:** Backward udaan ke liye sirf order ulta karna kaafi nahi; turns bhi badalne hote hain.

## Hal tak pahuncho

### Example 1: ek chhota loop dono taraf se

`plan = LSSR` lo. Forward starts LSSR, SSRL, SRLS aur RLSS dete hain. Ulta karne par RSSL milta hai, aur turns badalne par phir LSSR. Yaani doosri taraf udna forward jaisa hi dikh sakta hai, aur tab jawab F dena hai.

**Kyun ye example?** Isse dikhta hai ki ek hi record par dono directions fit ho sakti hain, isliye dono searches ka order matter karta hai.

### Brute force

Saare n starting checkpoints dono directions me try karo aur letter-by-letter milao. 200000 lagbhag ek jaise letters par ye karib 40 billion comparisons hain.

### Optimal

String ka har rotation us string ko do baar likhne par uske andar milta hai. To prefix function se `flown` ko `plan + plan` me dhoondo aur `n` se chhota pehla match lo. Backward udaan ke liye mirrored plan banao: ulta karo aur `L` ko `R` se badlo. Phir dhoondo. Wahan position `p` par match ka matlab start checkpoint `n - 1 - p` hai, to sabse bada `p` sabse chhota `k` deta hai.

## Code likho

Input padho, `matchCircuit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:training-circuit-replay-turn-l-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: mirrored text me pehla match lena, jo sabse bada `k` deta hai, ya turns badalna bhool jaana.

**Rotation double string ki substring hoti hai.**
