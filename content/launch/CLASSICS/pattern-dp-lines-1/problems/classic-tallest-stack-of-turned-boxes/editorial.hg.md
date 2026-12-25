## Samasya

**Ghumne wale cartons ko sabse ooncha stack karo, har ek teeno size me neeche wale se bada na ho.**

```text
Input   Output
5       19
9 5 5
4 8 6
3 5 7
6 2 6
1 2 3
```

Tower 9 5 5, phir 3 5 7, phir 1 2 3 ka jod 9 + 7 + 3 = 19 hai. Koi aur choice isse oonchi nahi.

## Samasya samjho

- Carton ghum sakta hai, to uske teen numbers ka koi tay kram nahi.
- Teeno size neeche wale se bade na hon, aur barabar chalta hai.
- Jawab height hai, jo 3 · 10^9 tak ja sakti hai.

> **Note:** Har carton ko aise rakho ki x ≤ y ≤ z ho aur z height ho. Agar do cartons kisi ghumav me fit hote hain to aise bhi fit hote hain, aur koi height ghat-ti nahi.

## Hal tak pahuncho

### Example 1: ek side branch

Cartons (6,6,6), (2,5,9) aur (3,3,3) lo. Bade se chhote kram me (6,6,6), (3,3,3), (2,5,9) aate hain. Doosra pehle par baithta hai, 9 deta hai. Teesre ki height 9 hai, jo 6 se zyada hai, to wo akela 9 se shuru hota hai. Jawab 9 hai.

**Kyun ye example?** Isse dikhta hai ki lamba carton chhote cube par nahi ja sakta, chahe uski sabse chhoti side fit ho.

### Brute force

Har bacha carton har ghumav me current tower ke upar try karo. Har level par choices guna hoti hain, to 3000 cartons me ummeed nahi.

### Optimal

Ghumane ke baad cartons ko bade se chhote sort karo, x, phir y, phir z dekhkar. Carton sirf apne se pehle wale par tik sakta hai. Har carton ke liye pehle ke us best tower ko lo jiska top y aur z me kam se kam utna bada ho (x pehle se kram me hai), aur apni z jodo. Sabse badi value jawab hai.

## Code likho

Input padho, `tallestStack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-tallest-stack-of-turne-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: sirf height se sort karna, ya sirf base check karke teesri size bhool jaana.

**Pehle har box ki shakl tay karo, phir ye sabse lambi chain ka sawal hai.**
