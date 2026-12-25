## Samasya

**Do rooms ke beech number range ke har move ke baad dono rooms ka sabse bada padosi antar batao.**

```text
Input              Output
5 3 4              190 45
1 10               0 45
1 200              0 100
2 100              0 100
1 50
1 55
1 2 40 60
2 3 52 150
3 1 1 1000000000
2 1 500 600
```

Room 1 me shuru me 10, 50, 55, 200 hain. Move 1, 50 aur 55 le jaata hai, to room 1 me 10 aur 200 bachte hain, gap 190, aur room 2 me 50, 55, 100 hain, gap 45.

## Samasya samjho

- Move range ke andar ka room `u` ka har number le jaata hai, sirf ek nahi.
- Gap sirf usi room ke padosiyon ko dekhta hai.
- Move ke dono rooms hamesha alag hote hain.

> **Note:** Do rooms ki kitabein aapas me ghuli ho sakti hain, to hataya gaya block room v ki kitabon ke beech gir sakta hai.

## Hal tak pahuncho

### Example 1: do chhote rooms jodna

Room P me 2 aur 30 hain, room Q me 12 aur 40. Gaps 28 aur 28 hain. Q ko P me daalo: list 2, 12, 30, 40, antar 10, 18, 10. Gap 18 ho gaya, dono purane gaps se chhota.

**Kyun ye example?** Naya gap dono purane gaps se nahi nikalta, to structure ko numbers order me dekhne padte hain.

### Brute force

Lists rakho, match hone wale numbers hatao aur phir sort karo. 25000 kitabon par 20000 moves yaani sau million se bahut zyada steps.

### Optimal

Numbers ki ek range wala node apna sabse chhota, sabse bada aur gap jaanta hai. Parent dono child gaps aur right child ke sabse chhote minus left child ke sabse bade me se bada leta hai. Har room ka aisa tree banao, nodes sirf wahan jahan kitabein hain. a..b hatane ke liye room u ka tree split karo: range ke andar ka poora node ek step me de diya jaata hai, aur sirf do borders ke nodes copy hote hain. Phir kata tree room v me merge karo: jahan sirf ek ke paas node ho use poora le lo. Har merge step ek node khatam karta hai, aur har split sirf lagbhag 60 banata hai, to kul kaam (n + q) log C ke paas rehta hai.

## Code likho

Input padho, `widestGaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:moving-book-blocks-widest-numb-run]]

Time complexity O((n + q) log C), C = 10^9 hai aur extra space O((n + q) log C) hai.

Aam galti: naya gap dono rooms ke purane gaps se nikalna. Ghule hue numbers ise tod dete hain.

**Sets ke beech poori value range bhejne ke liye ek tree split karo aur tukda doosre me merge karo.**
