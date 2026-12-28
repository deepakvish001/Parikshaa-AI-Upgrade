## Samasya

**Engine ko ek surakshit smooth maximum do aur rounding ka aisa kadam jisse pehle ke numbers phir bhi seekh saken.**

```text
Input                                Output
1                                    0.693147 1000.693147 -999.306853
2                                    0.500000 0.500000 0.500000 0.500000 0.500000 0.500000
leaf 3 2 0 0 1000 1000 -1000 -1000
top 0
```

1000 bahar nikaalne par doosri row 0 aur 0 hai; exponentials ka sum 2, log 0.693147, aur ant mein 1000 wapas judta hai.

## Samasya samjho

- `soft_top` ek column chhodta hai, isliye uska slope row par broadcast hota hai.
- `snap` slope kahan guzrega ye snap se pehle ke number se tay karta hai.
- `own` khud jodta hai, isliye sirf parent ka slope return karo.

> **Note:** Dono ops alag kism ke hain. Pehla push asli derivative hai, surakshit roop mein. Doosra ek chuna hua jhooth hai jo vyavahaar mein achha chalta hai.

## Hal tak pahuncho

### Example 1: ek row, ek snap

Row 1, 1, 3 ka maximum 3 hai. -2, -2 aur 0 ke exponentials 0.135, 0.135 aur 1 hain, kul 1.271. Result 3 + 0.240 = 3.240 hai, aur slopes 0.107, 0.107 aur 0.787. 3.240 ko step 1 aur range 0 se 5 ke saath snap karne par 3 milta hai aur slope poora guzarta hai.

**Kyun ye example?** Row ke slopes ka sum 1 hai, is op ki ek tez jaanch.

### Brute force

Ek baar mein ek leaf number ke liye value aur uska rate aage bhejo. Isme push nahi chahiye aur ye sahi hai, par har leaf number ke liye poora graph ek baar chalta hai, aur wo 60,000 ho sakte hain.

### Optimal

Row khisakne se result utna hi khisakta hai, isliye row ka maximum ghatao: koi exponent 0 se upar nahi aur sum kam se kam 1 hai. Sum mein har exponential ka hissa hi uska slope hai, jo pehle hi nikal chuka hai. Snap ke liye range ke andar wale numbers ka array rakho, aur wapsi mein usse guna karo.

## Code likho

Input padho, `soft_top` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(numbers of the graph) hai aur extra space O(numbers of the graph) hai.

Aam galti: Range ko snap ke baad wale number par jaanchna. 2.2 ban kar 2 ho jaata hai, jo andar hai, phir bhi result ab 2.2 ke saath nahi hilta.

**Jab chain rule kisi kadam ko bigaade, us kadam ko lapet do aur uska push haath se likho.**
