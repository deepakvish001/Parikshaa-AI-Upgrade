## Samasya

**Pattern aane tak beads ki expected ginti nikaalo, jab beads do dabbon se baari baari aati hain.**

```text
Input   Output
3 2     748683276
1 2 1
1 1
1 2
```

Ant 3/4 probability se box A par aata hai aur wahan 8 coins ka hai, box B par 21 ka. Average 45/4 hai.

## Samasya samjho

- Pattern kisi bhi box se shuru ho sakta hai, to pattern ki har jagah ki do probabilities ho sakti hain.
- Weights positive hain, to har colour dono dabbon se aa sakta hai.
- Jawab ek fraction hai, jo prime ke modulo print hota hai.

> **Note:** Players ki ginti beads ki ginti hai, kyonki har bead se pehle ek player aata hai.

## Hal tak pahuncho

### Example 1: pattern 1 1, probability box A me 1/2 aur box B me 1/4

Aakhri bead A se ho to uske player ke paas 2 hain, aur usse pehle wale ke paas, jo B par shuru hua, 4 · 2 = 8. B se ho to 4 aur 8. x = P(aakhri A se) lo: A wale players minus B wale 2x + 8(1 - x) - 8x - 4(1 - x) = 4 - 10x hain, aur ye x hona chahiye. To x = 4/11, aur E = 10x + 12(1 - x) = 124/11.

**Kyun ye example?** Dono groups ke paas dono tarah ke ant par paisa hai, to baantna sach me zaroori hai.

### Brute force

Har match hui lambai aur box ka ek unknown lo to 2n equations banti hain. Gauss elimination n³ steps leta hai.

### Optimal

Dono shuruaati boxes ke liye pattern ke saath 1 coin ka badhna nikaalo. Pattern ke saare borders par chalo: rukne par inhi players ke paas paisa hai. Use aakhri box aur shuruaati box ke hisaab se jodo. Har group fair hai, to uski expected ginti uske expected paise ke barabar hai. Gintiyon me 1 ka fark theek tab hai jab aakhri box A ho. x nikaalo, phir dono groups jodo.

## Code likho

Input padho, `expectedBeads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-bead-boxes-until-pattern-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: x = 1/2 maan lena. Ant us box par zyada likely hai jisme aakhri bead aasaani se milti hai.

**Jab ant kai tarah ka ho, to fair players ko tab tak baanto jab tak equations kaafi na ho jaayen.**
