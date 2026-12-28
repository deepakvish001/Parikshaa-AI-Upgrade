## Samasya

**Us search ko theek karo jise har row ke liye sabse bade cosine wali doosri row batani hai.**

```text
Input   Output
1       1 0.96000000
3 2     0 0.96000000
3 4     0 0.80000000
4 3
0 1
```

Row 0 aur 1 lagbhag parallel hain, 0.96; chhoti row 2 dono lengths ginne par sirf 0.8 tak pahunchti hai.

## Samasya samjho

- Cosine -1 aur 1 ke beech hota hai aur dono dishaon mein ek hi hota hai.
- Recipe khud kabhi nahi gini jaati.
- Zeros wali row ka cosine sabke saath 0 hai.

> **Note:** Do jaldi wale checks ko sahi jawab nahi chahiye: table apni mirror image jaisi honi chahiye, aur diagonal par 1 hona chahiye.

## Hal tak pahuncho

### Example 1: ek lambi aur ek chhoti row

Rows (6, 8) aur (0, 2) lo, lengths 10 aur 2, product 16. Cosine 16 / 20 = 0.8 hai. Mili hui table ke ek kone mein 16 / 4 = 4 hai aur doosre mein 16 / 100 = 0.16.

**Kyun ye example?** Dono kone alag hain, isliye ek nazar mein dikhta hai ki kuch chhoot gaya.

### Brute force

Har jodi lo, dono lengths aur product nikaalo, divide karo. 2,000 recipes par ye 4 million jodiyan hain, plain Python mein bahut dheema.

### Optimal

`X @ X.T` mein saare products hain. Lengths ke seedhe array se divide karna columns ko scale karta hai; dobara karna columns ko hi dobara scale karta hai. Dono mein se ek ko rows scale karni chahiye, isliye un lengths ko size 1 ki doosri axis do. Doosra tareeka: pehle data ki rows ko scale karo, size 1 ki axis rakh kar, aur baad mein multiply karo. Phir round karo, diagonal chhupao, aur `argmax` pehli sabse badi entry deta hai.

## Code likho

Input padho, `closest_recipe` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 · d) hai aur extra space O(n^2) hai.

Aam galti: Dono divisions ko khada kar dena. Ab poochne wali recipe do baar gini jaati hai aur lambi rows jeetti hain.

**Square table galat axis bhi maan leti hai; uska diagonal aur symmetry check karo.**
