## Samasya

**Type kiye text ko number kaise banayein aur galat text aur range se bahar number mein fark kaise karein?**

```text
Input      Output
3          OK 245
0 500      RANGE
<  245 >   RANGE
0 500
<-3>
0 500
<501>
```

`  245 ` sahi hai aur 0 se 500 ke andar. Texts `-3` aur `501` sahi hain par range ke bahar.

## Samasya samjho

- Shape pehle aati hai: kharab text `BAD` hai, uske digits kuch bhi kahein.
- Range khud `long long` jitni chaudi ho sakti hai, to koi extra type jagah nahi deta.

> **Note:** `long long` mein positive se ek zyada negative numbers hote hain.

## Hal tak pahuncho

### Example 1: sabse chhota `long long`

`-9223372036854775808` mein sign limit ko 9223372036854775808 banata hai. Digits unsigned variable mein judte hain, aur har step pehle dekhta hai ki agla limit ke andar rahega. Aakhri step theek limit par pahunchta hai. Result `-(mag - 1) - 1` se banta hai, jo signed range se bahar kabhi nahi jaata.

**Kyun ye example?** `long long` mein `-mag` yahan overflow karta.

### Brute force

Digits kaat lo, shuru ke zero hatao, aur limits se strings ki tarah compare karo. Chalta hai, par signs aur lengths ka dhyaan rakhna padta hai.

### Optimal

Spaces skip karo, ek sign padho, ek digit zaroori hai. Saare digits padho; jodne se pehle `mag > (limit - d) / 10` test karo aur sirf note karo ki number bahut bada hai. Peeche ke spaces skip karo. Kuch bacha ho to text kharab hai. Range uske baad hi dekho.

## Code likho

Input padho, `read_meter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) hai aur extra space O(1) hai.

Aam galti: digits ke beech mein hi `RANGE` return karna, ya pehle jodna aur baad mein negative result check karna, jo tab tak undefined ho chuka.

**Guna karne se pehle check karo, aur faisla sunane se pehle poora padho.**
