## Samasya

**Leak ke baad ranking dobara banao: interval ke saath clean scores, aur har lead ka faisla un questions se jo dono models ne pehli baar dekhe.**

```text
Input       Output
1           0 0.555556 0.000000 0.000000 0.489900 -1.165658 -0.167675 0 1 0
2 9         1 0.444444 0.500000 0.215213 0.784787 0.000000 0.000000 0 0 0
333330000
020001111
```

Model 0 9 mein se 5 report karta hai par apne 4 clean questions mein se 0 sahi karta hai. Model 1 un 4 ko poora sahi karta hai. Lead ka interval -1.165658 se -0.167675 tak hai, isliye pehli jagah reversed hai.

## Samasya samjho

- Ek cell ek model aur ek question ka hai, isliye wahi question ek model ke liye clean aur doosre ke liye leaked ho sakta hai.
- Lead published order mein dekhi jaati hai, tab bhi jab wo negative nikle.
- Jo questions dono ne sahi ya dono ne galat kiye, wo sirf $k$ badalte hain, $b$ ya $c$ nahi.

> **Note:** Sirf saajhe clean questions par milane se data ghatta hai. Do models mein har ek ke aadhe questions leaked hon to jodi ke liye lagbhag chauthai bachte hain, isliye kai leads open ho jaati hain. Imaandaar jawab yahi hai.

## Hal tak pahuncho

### Example 1: haath se ek jodi

14 saajhe clean questions par 8 sirf A ne sahi kiye aur 1 sirf B ne. Tab N = 16 aur lead 7 / 16 = 0.4375 hai. Root ke andar 9 + 1 - 49 / 16 = 6.9375 hai, uska root 2.633913, aur 1.96 guna wo bhaag 16 = 0.322654. Interval 0.114846 se 0.760154 tak hai, isliye lead hold karti hai.

**Kyun ye example?** Unhi 14 questions par 5 ke saamne 1 hota to interval -0.050 se 0.550 tak jaata, aur lead open hoti.

### Brute force

Har jodi ke liye saare questions par chalo. 200 models aur 4,000 questions par ye 19,900 jodiyan aur lagbhag 80 million dheeme steps hain.

### Optimal

Clean cells ko table C mein mark karo aur clean sahi cells ko R mein. C ka apne transpose se product saari jodiyon ka $k$ deta hai. R ka C - R ke transpose se product $b$ deta hai, aur uska transpose $c$ hai. Teeno tables formula mein daalo, rows aur columns ko reported score se sort karo, aur diagonal ke upar gino.

## Code likho

Input padho, `recheck_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m^2 n) hai aur extra space O(m n + m^2) hai.

Aam galti: Do clean scores ko seedhe milana. Agar ek model ke leaked questions kathin wale the, to uska clean hissa aasan hai aur clean score zyada.

**Do models ko wahin milao jahan dono imaandaar hain, aur interval ko kehne do ki kab pata nahi.**
