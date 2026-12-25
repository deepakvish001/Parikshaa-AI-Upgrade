## Samasya

**Wo charts gino jo post codes ki dono lists dete hain.**

```text
Input   Output
3       2
1 1 2
1 2 1
```

Head 1 doosri list ki pehli ya teesri entry ho sakta hai. Pehli se sirf right side wala head banta hai, teesri se sirf left side wala, aur har ek ek baar fit hai.

## Samasya samjho

- Code naam nahi hai: kai desks ka code ek ho sakta hai.
- Jo shapes same codes ko alag tarah rakhte hain, wo alag charts gine jaate hain.
- Galat copy wali lists kisi bhi chart me fit na ho, ye mumkin hai.

> **Note:** Alag codes hon to zyada se zyada ek chart hota hai. Repeat se head ki kai choices banti hain.

## Hal tak pahuncho

### Example 1: do barabar codes

4 4 aur 4 4 lo. Head 4 hai. Agar wo doosri list ki pehli entry hai to doosra desk uska right helper hai. Agar doosri entry hai to wo left helper hai. To 2 charts.

**Kyun ye example?** Sabse chhota repeat bhi do jawab de deta hai.

### Brute force

Har tree shape banao aur milao. 60 desks ke shapes kisi bhi computer ki pahunch se bahar hain.

### Optimal

Ek tukda dono lists me start aur ek length se tay hota hai. Uska head list ek ka pehla code hai. Doosre tukde me us code ki har jagah ek mumkin baantwara hai: utne desks left side me. Dono sides ki ginti multiply karo aur saari jagahon par jodo. Har tukda save karo taaki ek hi baar solve ho.

## Code likho

Input padho, `countCharts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:office-codes-count-matching-ch-run]]

Time complexity O(n^4) at worst, far less in practice hai aur extra space O(n^3) hai.

Aam galti: sirf pehli matching jagah lena. Wo alag codes ka jawab hai, repeat wale codes ka nahi.

**Jab choice tay na ho, har choice try karo aur alag sides ko multiply karo.**
