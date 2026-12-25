## Samasya

**Ek command line ko kaise split, trim aur check karein ki har galat line ko sahi code mile?**

```text
Input                    Output
3                        POST [Asha] 411001 750
<POST;Asha;411001;750>   HOLD 110001 7
<HOLD ; 110001 ; 07>     CANCEL 999999
<CANCEL;999999>          total 750
```

Har line mein pehchana hua word, sahi ginti ke fields aur sahi values hain, to koi fail nahi hoti. Total mein grams sirf `POST` line jodti hai.

## Samasya samjho

- Khaali fields gine jaate hain, isliye `CANCEL;` mein do fields hain aur wo pin par fail hota hai.
- Sirf pehla fail hone wala rule bataya jaata hai.

> **Note:** name ke andar spaces ho sakte hain; sirf bahar wale hatte hain.

## Hal tak pahuncho

### Example 1: ek saath kai galtiyaan

`HOLD; 12 ;x;` lo. Fields `HOLD`, `12`, `x` aur ek khaali hain. Word sahi hai, par `HOLD` ko teen fields chahiye, to code 2 hai. Kharab pin dekha hi nahi jaata. Aakhri `;` na ho to ginti sahi hai aur code 4 hai.

**Kyun ye example?** checks ka order tay karta hai ki kaunsa code jeetega.

### Brute force

Har field ko apni string mein copy karo aur baad mein check karo. Sahi hai, par kisi bhi length ke kitne bhi fields ki jagah chahiye.

### Optimal

Har `;` ko `strchr` se dhoondo, wahan kaato, aur field ko usi jagah trim karo. Saare fields gino par pehle chaar rakho. Word ko `strcmp` se milao. Phir ginti, copy karne se pehle name ki length, pin, aur number ko digit digit check karo, limit paar hote hi use badhana rok do taaki overflow na ho.

## Code likho

Input padho, `parse_command` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) hai aur extra space O(1) hai.

Aam galti: `strtok` lagana, jo khaali fields chhupa deta hai, ya `atoi`, jo `12kg` maan leta hai.

**Split, trim, ginti, check, aur uske baad hi store.**
