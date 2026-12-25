## Samasya

**JSON order se bilkul sahi JSON receipt kaise banate ho?**

```text
Input                                                                                          Output
1                                                                                              {"count":3,"lines":{"barfi":"40.00","peda":"25.00"},"sub":"65.00","tax":"3.25","total":"68.25"}
{"tax":5,"items":[{"name":"peda","price":12.5,"qty":2},{"name":"barfi","price":40,"qty":1}]}
```

Do lines 25.00 aur 40.00 deti hain, 65.00 par tax 3.25 aur total 68.25 hai, aur keys sorted order mein hain.

## Samasya samjho

- Paise har line par round hote hain, jodne se pehle.
- Aadha upar jaata hai, jo `Decimal` ka default nahi hai.

> **Note:** `json.dumps` `Decimal` nahi likh sakta, isliye har ek ko string banao.

## Hal tak pahuncho

### Example 1: paise ke do aadhe

Ek item lo, price 0.335, quantity 1, tax 0. Exact amount 0.335 hai. Half up 0.34 deta hai. Default rule even digit dhoondta hai aur yahan 0.34 hi deta hai, par 0.345 par wo 0.34 deta hai jabki dukaan ko 0.35 chahiye.

**Kyun ye example?** ek aadha kismat se sahi lag sakta hai, isliye odd aur even dono digit test karo.

### Brute force

Har price ko poore thousandths mein rakho, integer division se round karo aur braces khud likho. Exact hai, par lamba aur galti wala.

### Optimal

Line ko `parse_float=Decimal` se load karo, taaki float kabhi bane hi nahi. Multiply karo, `ROUND_HALF_UP` se `quantize` karo, aur naam ke hisaab se jodo. Tax bhi aise hi. String wali money values ka dictionary banao aur `sort_keys=True` aur `separators` ke saath dump karo, jo andar wala dictionary bhi sort karta hai.

## Code likho

Input padho, `receipt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `float` aur `round` lagana: 2.675 aadhe se thoda neeche store hota hai aur neeche jaata hai.

**Paise ko padhte hi Decimal banao.**
