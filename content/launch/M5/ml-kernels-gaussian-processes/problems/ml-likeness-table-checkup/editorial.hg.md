## Samasya

**Batao ki table dot products ki table ho sakti hai ya nahi; agar nahi, to kaunsa check fail hota hai aur kitne se.**

```text
Input               Output
2                   valid 1.000000
2 0.001             negative -1.000000
2.000000 1.000000
1.000000 2.000000
2 0.001
1.000000 2.000000
2.000000 1.000000
```

Jis table ke diagonal par 1 aur baaki jagah 2 hai, wo symmetric hai, par uski eigenvalues 3 aur -1 hain, isliye koi vectors use nahi bana sakte.

## Samasya samjho

- Symmetry ka check pehle aata hai aur fail hone par kaam wahin khatam.
- `uneven` ke saath number gap hai, aur baaki do words ke saath sabse chhoti eigenvalue.
- 0 se thodi neeche ki eigenvalue bhi chalti hai, minus `tol` tak.

> **Note:** Positive entries kuch saabit nahi karti. Rule tanh(a x·z + b) likeness jaisa dikhta hai, par negative b ke saath aksar is check mein fail hota hai.

## Hal tak pahuncho

### Example 1: ek line mein teen stations

Maan lo B, A se aur C se 0.8 milta hai, jabki A aur C ka 0 hai, aur diagonal par 1. Eigenvalues 1 aur 1 plus ya minus 0.8 · 1.414214 hain. Sabse chhoti 1 - 1.131371 = -0.131371 hai, isliye table negative hai.

**Kyun ye example?** Har akela joda theek lagta hai; bas teeno ek saath sach nahi ho sakte.

### Brute force

Table ko bahut saare chhote rotations se ghumao jab tak sirf diagonal bache. Plain Python mein 250 stations par crores steps lagte hain.

### Optimal

`|K - K.T|` ki sabse badi entry gap hai. Wo chhota ho to table ka apne transpose ke saath average lo. Symmetric tables ka routine real eigenvalues badhte kram mein deta hai, isliye pehli hi jawab hai. Phir use minus `tol` se compare karo.

## Code likho

Input padho, `check_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: Us routine ko seedha `K` de dena. Wo sirf neeche ka aadha padhta hai aur shikayat nahi karta, isliye kisi aur table ka jawab deta hai.

**Symmetric ho aur koi eigenvalue zero se neeche na ho: tabhi, aur sirf tabhi, table ke peeche vectors hain.**
