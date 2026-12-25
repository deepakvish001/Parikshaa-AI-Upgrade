## Samasya

**Har value ke liye `typeof` wala word aur asli pehchaan wala word do.**

```text
Input     Output
4         number number
7         string string
"seven"   object null
null      object array
[1,2]
```

`7` aur `"seven"` seedhe hain. `null` aur `[1,2]` dono ko `typeof` `object` bolta hai, isliye unke doosre words `null` aur `array` hain.

## Samasya samjho

- Pehla word kabhi nahi badalta; wo bilkul wahi hai jo `typeof` return karta hai.
- Sirf do tarah ki values ko alag doosra word chahiye.

> **Note:** `"null"` jaisi string phir bhi string hi hai; quotes maayne rakhte hain.

## Hal tak pahuncho

### Example 1: chhota sa box

Values `false` aur `[]` lo. `false` ke liye `typeof` `boolean` deta hai; wo na `null` hai na array, to label `boolean boolean` hai. `[]` ke liye `typeof` `object` deta hai; `Array.isArray` true hai, to label `object array` hai. Khaali array bhi array hi hai.

**Kyun ye example?** dono values "khaali jaisi" lagti hain, par ajeeb `typeof` sirf ek ka hai.

### Brute force

Number, string, boolean waghera har ek ke liye alag branch likh sakte ho aur dono words har baar type karo. Chal jaata hai, par jo `typeof` pehle se jaanta hai wahi dobara likhte ho aur galti ki kai jagah banti hain.

### Optimal

Zyadatar values ke liye `typeof` sahi jawab hai, do mashhoor exceptions ke saath. `typeof null` `object` hai, ye language ki purani galti hai jo ab theek nahi ho sakti. Array ek tarah ka object hai, isliye wo bhi `object` bolta hai. Function `function` bolta hai, jabki wo bhi object hai. Isliye `typeof` wala word rakho aur `value === null` aur `Array.isArray(value)` check karke doosra word badlo.

## Code likho

Input padho, `label` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `null` ko `!value` se check karna, jo `0`, `false` aur khaali string ko bhi pakad leta hai.

**`typeof` lagbhag har jagah sahi hai; `null` aur array yaad rakho.**
