## Samasya

**Call ko tabhi tak dohrao jab tak fayda ho sakta hai aur time bacha hai.**

```text
Input                                                                                                                                              Output
2                                                                                                                                                  {"status": 201, "tries": 3, "waits": [2, 4]}
{"budget": 20, "base": 2, "cap": 5, "replies": [{"status": 503, "takes": 1}, {"status": 0, "takes": 5}, {"status": 201, "takes": 1}]}              {"status": 429, "tries": 2, "waits": [30]}
{"budget": 60, "base": 1, "cap": 8, "replies": [{"status": 429, "takes": 1, "retry_after": 30}, {"status": 429, "takes": 1, "retry_after": 30}]}
```

Case 1 mein wait 2 aur 4 hain, aur aakhri call maan li jaati hai. Case 2 mein 30 ka doosra wait budget ke paar jaata, isliye 429 return hota hai.

## Samasya samjho

- `retry_after` courier ki apni baat hai: `cap` se upar ho tab bhi maani jaati hai.
- `cap` sirf un waits ko rokta hai jo tum khud nikalte ho.
- Call ke dauraan bhi ghadi chalti hai.

> **Note:** Asli client mein har wait mein thoda random time bhi jodte hain, taaki hazaar dukaanein ek hi second mein wapas na aayein.

## Hal tak pahuncho

### Example 1: tyohaar ki shaam ki mithai ki dukaan

Budget 10, base 1, cap 4. Second 1 par 500, wait 1, second 3 par 500, wait 2, second 6 par 500. Agla wait 4 hai aur 10 par khatam hota hai, theek budget par, isliye chalega.

**Kyun ye example?** Ye dikhata hai ki limit wait ke ant par lagti hai, shuruaat par nahi.

### Brute force

Replies ki list se poori shaam nikalo: har call ka ant, phir har wait, aur jahan budget paar ho wahan kaato. Numbers sahi aate hain, par asli client ko replies pehle se pata nahi hoti.

### Optimal

Ek hi loop rakho. Call karo, aur status aakhri ho to turant return karo. Warna retry gino, `retry_after` ya cap wala badhta wait lo, aur ghadi se poocho ki wait time par khatam hoga ya nahi. Tabhi sleep karo. Har reply ek hi baar dekhi jaati hai.

## Code likho

Input padho, `book_pickup` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) per case hai aur extra space O(1) hai.

Aam galti: Wait nikalne se pehle budget dekhna. 60 mein se second 59 par check paas ho jaata hai, aur phir code 30 second aur sota hai.

**Faisla us time se karo jab wait khatam hoga, abhi ke time se nahi.**
