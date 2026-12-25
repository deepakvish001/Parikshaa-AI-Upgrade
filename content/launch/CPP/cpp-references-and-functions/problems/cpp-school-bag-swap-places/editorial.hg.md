## Samasya

**Kaunsa function line ke do bags ko sirf front wala bhaari hone par exchange kare, aur bataye ki kiya ya nahi?**

```text
Input   Output
3 2     2
9 4 6   4 6 9
1 2
2 3
```

Line 9 4 6 hai. Pehle pair mein 9 front mein hai aur 4 peeche, to dono jagah badalte hain aur line 4 9 6 ho jaati hai. Doosre pair mein 9 front mein hai aur 6 peeche, to phir badalte hain: 4 6 9. Do exchanges.

## Samasya samjho

- `i` front bag hai aur `j` back bag, isliye `i`, `j` se bada bhi ho sakta hai.
- Ginti tabhi badhti hai jab sach mein jagah badli ho.

> **Note:** function ko line ke do bags milte hain, aur usi asli bags ko badalna hai.

## Hal tak pahuncho

### Example 1: ulta diya hua pair

Weights 2 aur 7 lo aur pair `2 1`. Front bag 2 hai jisme 7 hai, back bag 1 hai jisme 2 hai. 7 bhaari hai, to function 7 ko spare variable mein rakhta hai, `front` mein 2 likhta hai aur `back` mein 7. Dono references hain, isliye line khud 7 2 ho gayi, aur function `true` return karta hai.

**Kyun ye example?** isse dikhta hai ki front ka matlab pair ki pehli position hai, line mein left wala nahi.

### Brute force

Do weights ko saada `int` banakar pass karo aur naye values caller ko wapas do, jo unhe line mein dobara likhe. Chal jaata hai, par har caller ko doosra step yaad rakhna padta hai, aur ek bhooli hui line se line waisi ki waisi reh jaati hai.

### Optimal

Dono parameters `int&` rakho. Reference caller ke variable ka doosra naam hai, isliye koi value copy nahi hoti aur har likhna line mein hi pahunchta hai. Pehle compare karo, front bhaari nahi to turant `false` return karo. Warna ek value bacha lo, doosri khiskao, bachi hui rakh do aur `true` return karo. Ek hi bag ka pair barabar hota hai, isliye kuch nahi hota.

## Code likho

Input padho, `settleBags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `int front, int back` likh dena; phir function apni copies exchange karta hai aur line pehle jaisi rehti hai.

**Caller ka variable badalna hai to use reference se lo.**
