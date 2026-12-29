## Samasya

**Wo do lines kheencho jo pichhle mahine ko sabse sasta banayein, aur readers ko unki had se zyada na dein.**

```text
Input
1
{"room": 2, "costs": {"packer": {"missed": 30000, "wasted": 20000, "read": 5000}}, "resumes": [{"role": "packer", "score": 20, "good": false}, {"role": "packer", "score": 35, "good": true}, {"role": "packer", "score": 60, "good": false}, {"role": "packer", "score": 90, "good": true}]}

Output
{"cost": 10000, "high": 61, "low": 21, "missed": 0, "read": 2, "wasted": 0}
```

21 aur 61 ke beech theek wahi do resumes hain jahan score dhokha deta hai, aur dono ko padhna 10000 ka hai.

## Samasya samjho

- `missed` aur `wasted` ka daam har role ke liye alag hai, isliye ek khoya driver kai bekaar calls se bhaari ho sakta hai.
- `room` resumes mein gina jaata hai, paise mein nahi.
- `low` aur `high` barabar hon to koi kuch nahi padhta.

> **Note:** Ye lines pichhle mahine par baithti hain. Kavita ke use karne se pehle unhe kisi doosre mahine par aazmao, aur daam us se poochho: wo uske hain, tumhare nahi.

## Hal tak pahuncho

### Example 1: teen resumes wala mahina

Scores 10 achha, 50 achha nahi, 90 achha; missed 60, wasted 25, read 10. Sabko shortlist: 25. Pehle do ko mana: 60. 10 aur 50 ko padho: 20. Yaani low 0 aur high 51, cost 20.

**Kyun ye example?** Yahan padhna jeet-ta hai, jabki shortlist mein bhi sirf ek hi galti hai.

### Brute force

Lines ke saare 5253 jode aazmao aur har baar har resume ka faisla karo. 400 resumes ke liye ye ek mahine ke bees laakh faisle hain, chaalis mahinon ke liye bahut dheema.

### Optimal

Mana karne ki cost sirf `low` par tiki hai, shortlist ki sirf `high` par, aur padhna do running sums ke beech hai. Sab kuch score ke hisaab se ek baar jodo. Phir har jode ko kuch additions chahiye, aur cost, read, low aur high ka sabse chhota tuple jawab hai.

## Code likho

Input padho, `choose_lines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + 102²) hai aur extra space O(102) hai.

Aam galti: Sabse kam galtiyon wali lines chunna. Khoya driver aur bekaar call dono ek galti hain, par ek daam nahi.

**Limit ek business ka faisla hai: galtiyon par daam lagao, phir data ko chunne do.**
