## Samasya

**Tape ke kam se kam blocks se dhun banao, har block seedha ya ulta.**

```text
Input      Output
srgmp      4
grsmpgrm
```

Dhun `grs`, `mp`, `gr`, `m` me tootti hai. `grs` ulta `srg` hai aur `gr` ulta `rg` hai.

## Samasya samjho

- Tukda tape ya ulti tape ka substring hai.
- Ek hi block kai baar use ho sakta hai.
- Jo sur tape par nahi, wo `-1` deta hai.

> **Note:** Tukda tape ke end se ulti tape me nahi jaana chahiye, to beech me separator lagao.

## Hal tak pahuncho

### Example 1: sabse lamba tukda lena

Tape `abc` aur dhun `cbab` lo. Jagah 0 par sabse lamba tukda `cba` hai, ulti tape se. Jagah 3 par sabse lamba tukda `b` hai. Jawab 2.

**Kyun ye example?** Isme ek lamba ulta tukda hai aur uske baad ek chhota seedha.

### Brute force

Dhun ke har prefix ke liye har aakhri tukda try karo. Ye ek billion se zyada checks hain, aur har check tape scan karta hai.

### Optimal

Usable tukde ki har shuruaat bhi usable hai. Isliye sabse lamba tukda lena kabhi bura nahi: jo bachta hai wo doosre choice ke bache hisse ka ending hai, aur usse zyada tukde nahi lagte. Har jagah ka sabse lamba tukda nikalne ke liye `tape#reverse$tune` ke saare suffix sort karo. Do sorted entries ka common prefix unke beech ka sabse chhota LCP hai, to door jaane par sirf ghatta hai. Ek pass neeche aur ek pass upar har tune suffix ko sabse paas wale tape entry ka match de dete hain.

## Code likho

Input padho, `fewestPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:new-tune-spliced-from-old-tape-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: sirf tune suffix ke bilkul bagal wali entry dekhna. Wo entry khud tune suffix ho sakti hai.

**Doosre text ke saath sabse lamba match sorted order ke sabse paas wale padosi me hota hai.**
