## Samasya

**Chat ke words ke signs ko hash se chune gaye `B` boxes mein gino, aur un alag words ke jode gino jo ek box baantte hain.**

```text
Input            Output
1                0 1 0 -1 1
2 5              0 -1 0 -1 0
3 bhai aaj kal   2
2 garam chai
```

"aaj" aur "garam" box 1 mein +1 aur -1 signs ke saath milte hain, aur "kal" aur "chai" box 3 mein, dono -1 ke saath. Isliye 2 clashes hain.

## Samasya samjho

- Hash sirf letters se banta hai, isliye word ko har chat mein wahi box aur sign milta hai.
- Table mein `B` columns hi rehte hain, chahe log kitne bhi words banayein.
- Clashes poore case par gine jaate hain, alag alag words ke.

> **Note:** List na rakhne ki keemat ye hai ki do words ek column baant sakte hain. Sign ki wajah se aisa mel average mein cancel hota hai, jabki seedhe counts sirf badhte.

## Hal tak pahuncho

### Example 1: ek chat, chaar boxes

`B = 4` aur chat "theek chai theek yaar" lo. Teeno words box 0 mein girte hain: "theek" +1 ke saath, "chai" -1 ke saath, "yaar" +1 ke saath. Box mein 1 - 1 + 1 + 1 = 2 aata hai. Usme 3 alag words hain, isliye 3 * 2 / 2 = 3 clashes.

**Kyun ye example?** Isme ek dohraav, ek cancel karta sign aur ek box mein teen words hain, yahi teen jagah ginti bigadti hai.

### Brute force

Har likhe word ka hash dobara nikaalo aur alag words ke har jode ko milao. 20000 alag words par ye 200 million jode hain.

### Optimal

Word se uske box aur sign tak ek dictionary rakho, taaki har alag word ka hash ek hi baar bane. Har likhe word ki row, box aur sign ikattha karo aur `np.add.at` se jodo, jo dohraye gaye cells ko sahi ginta hai. Clashes ke liye gino ki har box mein kitne alag words hain, c, aur c * (c - 1) / 2 jodo.

## Code likho

Input padho, `fill_boxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(letters + n · B) hai aur extra space O(n · B + D) hai.

Aam galti: Khoye hue boxes ginna. Alag words minus used boxes ek box ke teen words par 2 deta hai, par jode 3 hain.

**Hash word list ki jagah leta hai, aur keemat hai kuch saajhe boxes.**
