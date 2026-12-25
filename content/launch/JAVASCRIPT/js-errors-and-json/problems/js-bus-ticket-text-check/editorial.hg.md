## Samasya

**Bina bharose wali text line ko saaf ticket kaise banayein, ya saaf error kaise throw karein?**

```text
Input                                           Output
4                                               {"name":"Asha","seat":12,"fare":45}
{"name":" Asha ","seat":12,"fare":45,"bus":7}   rejected: bad seat
{"name":"Ravi","seat":41,"fare":45}             rejected: not an object
[1,2]                                           rejected: bad json
{"name":
```

Pehli line har test paas karti hai, aur extra field `bus` copy nahi hota. Doosri mein seat 40 se ek zyada hai. Teesri array hai aur chauthi adhoori, isliye parsing fail.

## Samasya samjho

- Galat text par `JSON.parse` `SyntaxError` throw karta hai.
- Valid JSON ka bhi shape galat ya types galat ho sakte hain.
- Checks ka order tay karta hai ki kaunsa message dikhega.

> **Note:** `1e400` valid JSON hai aur `Infinity` ban jaata hai.

## Hal tak pahuncho

### Example 1: ek message, kai jaal

`{"name":"Sia","seat":"9","fare":20}` lo. Ye parse hota hai, aur asli object hai. Name letters wali string hai. Seat text `"9"` hai, number 9 nahi, isliye `Number.isInteger` false hai aur function `bad seat` throw karta hai. Fare dekha hi nahi jaata.

**Kyun ye example?** screen par sahi dikhne wali value ka type phir bhi galat ho sakta hai.

### Brute force

String searches se text kaato aur teeno values khud padho. Spaces, keys ka doosra order, name ke andar comma ya gayab bracket, har ek ko apna code chahiye, aur kuch na kuch chhoot hi jaata hai.

### Optimal

`JSON.parse` ko `try` ke andar text padhne do, aur uske error ki jagah apna do. Phir `null`, arrays aur saadi values ko bahar karo. Name, seat aur fare ko isi order mein `typeof`, `Number.isInteger` aur `Number.isFinite` se check karo, jo string ko kabhi convert nahi karte. Naya object return karo taaki extra fields aage na jaayein.

## Code likho

Input padho, `readTicket` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * L) hai aur extra space O(L) hai.

Aam galti: `Number(value.seat)` use karna, jo chupchaap `"9"` aur `true` maan leta hai.

**Bahar se aayi kisi cheez par tab tak bharosa mat karo jab tak type aur range check na ho.**
