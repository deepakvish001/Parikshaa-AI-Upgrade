## Samasya

**Har bracket pair ka text ulta karo, andar wale pehle, aur bache hue letters print karo.**

```text
Input      Output
a(b(cd))   acdb
```

`a(b(cd))` me andar ka hissa `dc` banta hai, to bahar wale pair me `bdc` hai. Ulta karne par `cdb`, aur note `acdb` padha jaata hai.

## Samasya samjho

- Har bracket ka jodidaar hai, to har pair saaf hai.
- Do pair ke andar wala letter do baar palatta hai aur phir seedha ho jaata hai.
- Aas paas wale pair alag hain, par unke bahar ka pair unki jagah bhi badal deta hai.

> **Note:** Answer me bracket kabhi nahi aata. Wo sirf batate hain ki padhne ki disha kahan badalni hai.

## Hal tak pahuncho

### Example 1: ek ke andar do hisse

`((ab)(cd))` lo. Andar ke hisse `ba` aur `dc` bante hain. Bahar wala pair `badc` ko `cdab` banata hai. Walk karte hue hum door wale end se ghuste hain, to pehle `cd` seedha padha jaata hai, phir `ab`.

**Kyun ye example?** Isme dono asar ek saath dikhte hain: letters do baar palatte hain, aur dono hisse jagah badalte hain.

### Brute force

Andar wala pair kaato, text ulta karo, wapas rakho, baar baar. 25000 nested pairs ke andar 50000 letters hon to arab se zyada letters idhar udhar hote hain.

### Optimal

Ulta hissa bas wahi text doosri taraf se padhna hai. Khule positions ke stack se har bracket ka jodidaar store karo. Phir position 0 se right ki taraf padho. Bracket par jodidaar par jump karo aur disha palto. Letter par use likho. Phir ek step lo. Koi bracket do baar se zyada nahi chhuta aur har letter ek baar likha jaata hai. Isliye kaam O(n) hai. Interviewer aage pooch sakta hai ki doosre pass ke bina karo, aisi parts ki list se jo dono taraf se jud sake.

## Code likho

Input padho, `readNote` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mirror-notes-inside-br-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har band bracket par text ko sach me ulta karna. Chhote notes pass ho jaate hain, gehre notes par time out.

**Text ko mat hilao; padhne ki disha badlo.**
