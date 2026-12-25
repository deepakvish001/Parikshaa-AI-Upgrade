## Samasya

**Typed page se original tak sabse kam marks batao, agar wo `k` se zyada na ho.**

```text
Input    Output
3        1
preses
press
```

Typed page me ek `e` zyada hai. Use delete karna kaafi hai, to jawab 1 hai.

## Samasya samjho

- Mark insert, delete, replace ya paas wale letters ka swap hai.
- Swap hui jodi dobara nahi chhooi jaati.
- `k` se zyada marks par jawab sirf `-1` hai.

> **Note:** Dono texts me 400000 letters ho sakte hain, par `k` zyada se zyada 500 hai.

## Hal tak pahuncho

### Example 1: ek swap aur ek chhuta letter

`cta` aur `cats` lo. 0 marks me sirf `c` milta hai. 1 mark me `ta` swap karne se dono ke teen letters cover hote hain. Original me ek `s` abhi baaki hai. 2 marks me wo insert hota hai, to jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki yaad bas ye rakhna hai ki positions ka har fark kitni door tak jaata hai.

### Brute force

`s` ke har prefix aur `t` ke har prefix ki table me `1.6·10^11` cells hain.

### Optimal

`d = i - j` us table ki ek diagonal hai. Barabar letters free hain, aur diagonal par aage cost kabhi ghatti nahi. To har `e` ke liye har diagonal par sirf sabse door `i` rakho. Step `e` me replace usi diagonal par ek aage jata hai, delete `d - 1` se aata hai, insert `d + 1` se, aur swap do aage jata hai jab do letters cross milte hain. Sabse accha lo, dono texts ke andar raho, phir barabar letters paar karo. Slide ki length prefix hash aur binary search se nikalti hai. Jab diagonal `|s| - |t|` `s` ke end par pahunche, ruk jao.

## Code likho

Input padho, `fewestMarks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:proofreader-marks-within-the-l-run]]

Time complexity O(k² · log n + n) hai aur extra space O(n + k) hai.

Aam galti: har difference par thoda aage dekh kar mark chunna. Abhi sasta laga choice baad me mehenga pad sakta hai.

**Jab jawab chhota ho, jawab ke hisaab se search karo aur sirf frontier rakho.**
