## Samasya

**Dobara aayi request ko pehli wala jawab do, aur shop ko wo sirf ek baar dikhao.**

```text
Input                                       Output
7                                           order 1
60                                          order 1
stock shirt 5                               order 2
ask 0 asha k1 {"item":"shirt","count":2}    sold out
ask 9 asha k1 {"item":"shirt","count":2}    order 3
ask 20 asha k2 {"item":"shirt","count":2}   orders 3
ask 21 asha k3 {"item":"shirt","count":2}
ask 60 asha k1 {"item":"shirt","count":1}
```

Asha ka app 9 par `k1` phir bhejta hai kyunki jawab nahi aaya. Use phir `order 1` milta hai. 60 par rakha hua jawab bahut purana hai, isliye wahi key naya order banati hai.

## Samasya samjho

- Jise kuch sunai nahi diya, wo nahi jaan sakta ki order bana ya nahi. Phir bhejna sahi hai, isliye use surakshit banana server ka kaam hai.
- Key kehti hai "ye wahi ichchha hai". Uske bina ek parent ke 2 barabar orders aur repeat me fark nahi ho sakta.
- Body isliye rakhi jaati hai ki app ki galti pakdi jaaye: 2 ichchhaon ke liye ek key.

> **Note:** `sold out` ek poora jawab hai. Sirf `ShopDown` kehta hai ki kuch nahi hua.

## Hal tak pahuncho

### Example 1: doosri ichchha ke liye wahi key

`keep` 100 lo. 0 par Ravi `k7` se 1 belt maangta hai aur `order 1` paata hai. 5 par uska app `k7` ke saath 3 belts bhejta hai. Jawab `key used` hai, `order 1` nahi. 8 par pehli request phir aati hai aur use ab bhi `order 1` milta hai.

**Kyun ye example?** 5 par `order 1` jawab milta, to Ravi maan leta ki 3 belts aa rahi hain.

### Brute force

Har nayi request ke liye saari purani requests padho. 2000 requests par ek jawab ke liye 2000 tak kadam.

### Optimal

Ek dictionary rakho jiski key sender aur key ka joda hai. Value me samay, parse ki hui body aur jawab hain. Pehle wahan dekho. Taaza note mile, to bodies milao aur lautao. Nahi to `work` ko call karo, aur note tabhi likho jab wo laut aaye.

## Code likho

Ek `Once` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per request hai aur extra space O(k) for k kept keys hai.

Aam galti: Kaam se pehle note likh dena. Shop band ho, to note kehta hai ki kuch ho gaya, aur aage ki har koshish ko aise order ka jawab milta hai jo hai hi nahi.

**Key se retry tabhi surakshit hota hai jab uske saath body aur jawab dono rakhe hon.**
