## Samasya

**Har score ko S-curve se chance mein badlo, raaste mein koi overflow kiye bina.**

```text
Input                            Output
2                                0.500000 0.880797 0.000000 1.000000
4 float                          0.731059 0.268941 0.047426
0.000 2.000 -1000.000 1000.000
3 int
1 -1 -3
```

-1000 par jawab 0.000000 hai, jabki likhe hue formula ko pehle bahut bada exp(1000) chahiye hota.

## Samasya samjho

- Jawab hamesha 0 se 1 ke beech hai; sirf beech ka ek step bahut bada hai.
- Scores poore numbers ho sakte hain, par chances decimals hain.
- Bahut chhota exp jo 0 ban jaaye, nuksaan nahi karta, kyunki wo 1 mein judta hai.

> **Note:** Haan ya na bolne wale kai models is curve par khatam hote hain. Training mein scores bade ho sakte hain, aur tab ek `inf` ya `nan` poore model mein fail jaata hai.

## Hal tak pahuncho

### Example 1: score -3

exp(3) lagbhag 20.0855 hai, isliye likha hua formula 1 / 21.0855 = 0.0474 deta hai. Doosra roop exp(-3) = 0.0498 leta hai: 0.0498 / 1.0498 = 0.0474. Jawab wahi, aur doosre ko bada number milta hi nahi.

**Kyun ye example?** -3 par dono roop chalte hain, isliye dikhta hai ki dono ek hi baat kehte hain.

### Brute force

Bahut badi range wale decimal numbers formula ko jaisa hai waisa chala lete hain. Wo ek baar mein ek score lete hain aur float array se kai guna dheeme hain.

### Optimal

Fraction ke upar aur neeche ko exp(x) se guna karo: ab wo exp(x) / (1 + exp(x)) hai. Pehla roop 0 se upar surakshit hai, doosra 0 se neeche. Dono ko sirf t = exp(-|x|) chahiye, jo 0 aur 1 ke beech hai. Poore array ka t nikalo, phir sign dekh kar 1 / (1 + t) ya t / (1 + t) chuno.

## Code likho

Input padho, `chance_of_passing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `np.where` ke andar exp(-x) aur exp(x) dono likh dena. Wo chunne se pehle har score par dono taraf nikalta hai, isliye overflow phir bhi hota hai.

**Agar wahi value negative number se likhi ja sakti hai, to exp ko bada positive number kabhi mat do.**
