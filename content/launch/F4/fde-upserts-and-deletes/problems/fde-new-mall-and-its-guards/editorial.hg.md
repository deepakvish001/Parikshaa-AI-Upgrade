## Samasya

**Judi hui rows ka mila-jula batch aise likhna ki database kabhi mana na kare, aur jo na likha ja sake use report karna.**

```text
Input
1
{"rows": [{"table": "client", "id": "CL-1"}, {"table": "site", "id": "ST-1", "client": "CL-1"}], "save": [{"table": "shift", "id": "SH-1", "site": "ST-2", "worker": "W-1"}, {"table": "site", "id": "ST-2", "client": "CL-2"}, {"table": "worker", "id": "W-1", "boss": null}, {"table": "client", "id": "CL-2"}, {"table": "shift", "id": "SH-2", "site": "ST-7", "worker": null}], "delete": ["ST-1"]}

Output
{"held": ["SH-2"], "rows": {"CL-1": [], "CL-2": [], "SH-1": ["ST-2", "W-1"], "ST-2": ["CL-2"], "W-1": []}}
```

Chaar rows jaati hain, `SH-2` anjaan site ke kaaran rukti hai, aur `ST-1` delete hoti hai.

## Samasya samjho

- Row ko save hote waqt apne parents chahiye, aur delete hote waqt uske children nahi hone chahiye.
- Rukna phailta hai: jise ruki hui row chahiye wo bhi rukti hai.
- Naya version row ko purane parent se hata sakta hai aur us parent ko azaad kar sakta hai.

> **Note:** Kuch databases links ko sirf transaction ke ant mein check kar sakte hain. Tab andar ka kram matter nahi karta, par bina parent ki ek row phir bhi sab rok deti hai, isliye ruki rows to dhoondhni hi padti hain.

## Hal tak pahuncho

### Example 1: site jo badal di gayi

`ST-1` par shift `SH-1` hai. Batch `ST-2` laata hai, `SH-1` ko wahan le jaata hai aur `ST-1` ko delete karta hai. Pehle save: `ST-2`, phir `SH-1`. Ab `ST-1` ko koi point nahi karta, aur wo jaati hai. Pehle delete karte to `ST-1` par shift hoti aur wo bekaar mein rukti.

**Kyun ye example?** Ye wo case hai jismein har kadam allowed hai, par sirf ek kram mein.

### Brute force

Har row ko akele dekho, uske links har chain ke ant tak. Jawab sahi hai, par wahi chains baar baar chalni padti hain.

### Optimal

Intezaar kar rahi rows par rounds mein chalo, aur jinke saare parents wahan hain unhe save karo. Jis round mein kuch save na ho wahan ant: baaki rukti hain, gol ghere bhi. Phir deletes ke rounds, bina children wali rows lekar.

## Code likho

Input padho, `load` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds · b) calls per case hai aur extra space O(b) hai.

Aam galti: Tables ke fixed kram par bharosa. Wo tab tak chalta hai jab tak koi table khud ko point na kare, jaise workers apne supervisors ko karte hain.

**Upar se neeche banao, neeche se upar kholo.**
