## Samasya

**Kam se kam kitne letters kaatein ki dono board ek jaise padhe jaayen.**

```text
Input   Output
abc     2
acb
```

Board abc aur acb hain. Dono jo sabse zyada rakh sakte hain wo 2 letters hain, jaise ab. Har board me 3 letters hain, to har ek se 1 katta hai, total 2.

## Samasya samjho

- Sirf hataana allowed hai, letter badalna ya khiskaana nahi.
- Ginti dono board ki milakar hai.
- Ek jaise board ko 0 removals chahiye.

> **Note:** Kam se kam kaatna matlab zyada se zyada rakhna.

## Hal tak pahuncho

### Example 1: do chhote board

`gobi` aur `bhindi` lo. Dono me usi kram me aane wale letters kam hain: `bi` ek choice hai, kyunki dono me b, i se pehle aata hai. 3 letters wali koi choice nahi chalti. To har board par 2 letters bachte hain. Pehle board se 4 - 2 = 2 aur doosre se 6 - 2 = 4 katte hain, total 6.

**Kyun ye example?** Board ki lengths alag hain, to dikhta hai ki har board apni alag ginti khota hai.

### Brute force

Pehle board ke letters ka har subset lekar doosre par check karo. 1500 letters me subsets bahut zyada hain.

### Optimal

Table ke cell me rakho ki `a` ke pehle `i` aur `b` ke pehle `j` letters dono zyada se zyada kitne letters rakh sakte hain. Aakhri letters match hon to upar-baayein wale cell me 1 jodo. Nahi to upar aur baayein me se behtar lo. Har row ko sirf pichhli row chahiye. Jawab `n + m - 2 * L` hai.

## Code likho

Input padho, `crossOuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-stall-lists-cross-out-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: har letter ko doosre board par pehli jagah se pakadna. Ek jaldi wala match baad ke kai match rok sakta hai.

**Do strings barabar karne ke liye kam se kam removal matlab unka sabse lamba common hissa rakhna.**
