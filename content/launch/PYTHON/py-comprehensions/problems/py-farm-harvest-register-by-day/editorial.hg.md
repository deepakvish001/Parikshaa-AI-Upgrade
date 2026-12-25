## Samasya

**Alag length wali rows se din wali lists kaise banayein, bina kuch khoye aur bina bekaar kaam ke?**

```text
Input     Output
2         days 3
3 5 8 2   5 4
3 4 0 7   8 0
          2 7
```

Dono rows mein teen din hain, isliye har din mein pehle khet 1 ki aur phir khet 2 ki value aati hai.

## Samasya samjho

- Row jaldi khatam ho sakti hai; jo value nahi hai use chhodo, uski jagah `0` mat bharo.
- Likha hua `0` asli harvest hai aur apne din mein rehta hai.

> **Note:** dinon ki ginti sabse lambi row se aati hai, pehli row se nahi.

## Hal tak pahuncho

### Example 1: teen alag length wali rows

Rows `[3]`, `[1, 4]` aur `[]` lo. Sabse lambi mein do values hain, to do khali lists banti hain. Pehli row list 0 mein `3` daalti hai. Doosri list 0 mein `1` aur list 1 mein `4` daalti hai. Teesri kuch nahi jodti. Result `[[3, 1], [4]]` hai.

**Kyun ye example?** doosre din mein ek hi value hai, aur khali row ka koi kharcha nahi.

### Brute force

Har din ke liye sab rows par chalo aur dekho ki row us din tak pahunchti hai ya nahi. Chhota aur sahi hai, par kharcha rows guna din hai. 50000 rows aur 50000 values wali ek row par ye arbon checks hain.

### Optimal

Lengths par `max` se width nikalo, `default=0` ke saath. `[[] for _ in range(width)]` se din wali lists banao, taaki har list alag ho. Phir har row ek baar padhi jaati hai, aur `enumerate` har value ka din batata hai. Kharcha rows ki ginti plus values ki ginti hai. `zip(*rows)` barabar rows ke liye saaf hai, par sabse chhoti row ke baad sab gira deta hai.

## Code likho

Input padho, `by_day` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r + total) hai aur extra space O(total) hai.

Aam galti: `[[]] * width` likhna, jo ek hi list ko dohrata hai, to har value har din mein dikhti hai.

**Nested comprehension sundar dikhta hai, par gino ki wo kitne jode dekhta hai.**
