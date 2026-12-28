## Samasya

**Kai chances ke logs se har row ke liye unke jod ka log nikalo.**

```text
Input                 Output
1                     -4999.306852819 0.000000000 -inf
3 2
-5000.000 -5000.000
0.000 -inf
-inf -inf
```

Log -5000 wale do chances ka jod ek ka dugna hai, isliye log mein log 2 = 0.693 badhta hai: jawab lagbhag -4999.307 hai.

## Samasya samjho

- Har entry log hai, isliye logs ko seedha nahi jodna: usse chances guna ho jaate.
- `-inf` matlab chance 0, aur wo kuch nahi jodta.
- Har row ko apna shift chahiye, kyunki rows mein hazaaron ka farq ho sakta hai.

> **Note:** Shabdon par kaam karne wale models saikdon chances guna karte hain. Wo sab logs mein rehte hain, aur wahan total isi tarah liya jaata hai.

## Hal tak pahuncho

### Example 1: -2000 aur -2001 wali row

Sabse badi value -2000 hai. Use ghatao: 0 aur -1. Exp 1 aur 0.3679 hain, jod 1.3679 aur uska log 0.3133. -2000 wapas jodo: -1999.6867.

**Kyun ye example?** exp(-2000) aur exp(-2001) dono float mein 0 hote, phir bhi jawab aaram se nikal aata hai.

### Brute force

Bahut badi range wale decimal numbers sach mein exp(-2000) nikal kar jod sakte hain. Ye sahi hai, par ek baar mein ek number leta hai aur badi table par bahut dheema hai.

### Optimal

Har log mein c jodne se har chance, aur isliye jod bhi, exp(c) guna ho jaata hai; jod ka log bas c badhta hai. Yaani row ko aaraam se khiska sakte hain aur jawab wapas khiska sakte hain. Row ki sabse badi value chuno aur ghatao: ek term theek 1 hai, baaki 0 aur 1 ke beech. Jo term 0 ban jaate hain wo 1 ke saamne bahut chhote hain. Sabse badi value `-inf` ho to 0 se khiskao; jod 0 hai aur uska log `-inf`, jaisa chahiye.

## Code likho

Input padho, `log_total_chance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d) hai aur extra space O(n · d) hai.

Aam galti: Sirf `-inf` wali row ko uski sabse badi value se khiskana. `-inf` minus `-inf` ka jawab `nan` hai.

**Logs mein poori row ko surakshit jagah le jaa sakte ho, bas jawab ko wapas laana mat bhoolo.**
