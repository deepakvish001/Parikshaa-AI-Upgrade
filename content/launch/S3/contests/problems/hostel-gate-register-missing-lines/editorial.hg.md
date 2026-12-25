## Samasya

**Aise register se chhooti sabse kam lines batao jisme bahar aur andar bari bari aana chahiye.**

```text
Input   Output
IOOI    2
```

`IOOI` me pehla letter andar baithe student ke liye galat hai, aur saath aaye do `O` ke beech ek `I` chahiye.

## Samasya samjho

- `O` matlab Ravi bahar gaya, `I` matlab andar aaya.
- Pehli line se pehle aur aakhri line ke baad wo andar hai.
- Jo lines likhi hain wo kabhi galat nahi hoti.

> **Note:** Sachcha register hamesha `OIOIOI...` hota hai aur `I` par khatam hota hai, ya khali hota hai.

## Hal tak pahuncho

### Example 1: teen lines

`OOI` lo. Pehla `O` theek hai. Doosre `O` par wo pehle se bahar hai, to ek `I` judta hai. Phir `I` theek hai aur wo andar khatam karta hai. Jawab 1 hai.

**Kyun ye example?** Isse dikhta hai ki ek gap ek dohraav ko theek karta hai.

### Brute force

Ravi ki dono jagahon ke liye sabse sasti repair rakho. Ye bhi linear hai, par zyada dhyan maangta hai.

### Optimal

Yaad rakho ki Ravi kahan hai. Andar hote hue `I`, ya bahar hote hue `O` aaye, to uske pehle ek line chhooti hai; 1 jodo. Har haal me likhi hui line batati hai ki ab wo kahan hai. Aakhri line ke baad wo bahar ho to 1 aur jodo. Jawab isse chhota nahi ho sakta, kyunki aisi har jagah ko apni ek line chahiye.

## Code likho

Input padho, `missingLines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-gate-register-missing-l-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf `O` aur `I` ki ginti milaana, jo galat kram pakad nahi paata.

**State ko follow karo, aur wahin theek karo jahan wo tootti hai.**
