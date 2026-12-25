## Samasya

**Slip ki books ek ek karke dete hue pehle thrown error par kaise rukte hain?**

```text
Input     Output
3 3 2     lent 2 | left 5
2 0 5     stopped after 1: no copy of 2 | left 4
0 0 0     fine
2 2 1 3
2 2 3 2
1 1 1
```

Pehli slip saat mein se do copies leti hai, to paanch bachti hain. Doosri slip book 3 deti hai, phir book 2 ki koi copy nahi, to loop ek book ke baad khatam aur chaar copies bachti hain.

## Samasya samjho

- `throw` function ko turant khatam karta hai aur ek `Error` object ko sabse paas wale `catch` tak le jaata hai.
- Error ka text `e.message` mein hota hai.
- Error se pehle di gayi book wapas nahi li jaati.

> **Note:** slip ka check bhi throw kar sakta hai, isliye wo usi `try` ke andar hona chahiye.

## Hal tak pahuncho

### Example 1: beech mein tooti slip

Ek slip lo jisme books 4, 6 aur 4 hain, aur book 6 ki koi copy nahi. Counter 0 se shuru hota hai. Book 4 milti hai aur counter 1 ho jaata hai. Book 6 ki call throw karti hai, isliye counter badhane wali line chhoot jaati hai aur baaki loop bhi. `catch` return karta hai `stopped after 1: no copy of 6`.

**Kyun ye example?** book 4 ki doosri copy kabhi maangi hi nahi gayi, jabki wo slip par thi.

### Brute force

Har call ko apne `try` mein lapeto, pehla message ek variable mein rakho aur loop se `break` karo. Kaam wahi hota hai, par flag aur `break` do aur cheezein hain jo galat ho sakti hain, aur `break` bhoologe to books milti rahengi.

### Optimal

Thrown error khud hi loop se bahar le jaata hai. Isliye check aur loop ke bahar ek `try` rakho, aur har successful call ke baad gino. Counter ko block ke bahar declare karo, kyunki `try` ke andar bana `let` `catch` mein nahi dikhta. Failure ka text `catch` se return karo aur success ka uske baad.

## Code likho

Input padho, `lendSlip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(1) hai.

Aam galti: `try` ko loop ke andar rakhna, jo error pakad kar agli book bhi de deta hai.

**Loop ke bahar ek `try` ka matlab hai pehla throw loop khatam.**
