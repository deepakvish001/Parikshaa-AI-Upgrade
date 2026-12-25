## Samasya

**Batao ki kya pehla player apne uthane se saajhe total ko T tak pahunchana pakka kar sakta hai.**

```text
Input   Output
3 5     YES
```

Tokens 1, 2, 3 aur `T` = 5 me Farhan 1 se shuru karta hai. Gurdeep 2 ya 3 se 5 tak nahi pahunchta, aur wo jo bhi le, doosra token Farhan ko 6 tak le jata hai.

## Samasya samjho

- `m` tokens ki ginti hai, `T` wo total hai jahan pahunchna hai.
- Jawab `YES` tabhi hai jab Farhan har reply ke khilaf jeet jaye.
- Agar 1 + 2 + ... + m, `T` se kam hai, to jawab `NO` hai.

> **Note:** Har token sirf ek baar use hota hai. Isliye ye wo aasaan remainder wala game nahi jahan har number hamesha milta hai.

## Hal tak pahuncho

### Example 1: paanch tokens aur total 9

Tokens 1 se 5 lo aur `T` = 9. Farhan 5 se shuru kare to Gurdeep 4 lekar 9 bana deta hai. To opening maayne rakhti hai: chaal tabhi achhi hai jab saamne wale ke har reply ke baad bhi tumhare paas jeetne wala jawab ho.

**Kyun ye example?** Isse dikhta hai ki sabse bada token kharab opening ho sakta hai, kyunki wo total ko saamne wale ke kaafi paas pahuncha deta hai.

### Brute force

Har mumkin game khelo. Har baari sab free tokens try hote hain, to 20 tokens par lagbhag 20! orders bante hain, bahut zyada.

### Optimal

Used tokens ka set total bhi tay karta hai aur ye bhi ki baari kiski hai. Isliye uska jawab kabhi nahi badalta, aur use 20 bits ke mask ke neeche rakh sakte ho. Mask ke liye har free token `x` try karo: agar `x` bache hue need tak pahunche, to chalne wala jeetta hai. Agar `x` lene ke baad ka mask opponent ke liye haarne wala hai, tab bhi chalne wala jeetta hai. Warna mask haarne wala hai. Search se pehle check karo ki saare tokens ka jod `T` tak pahunchta hai. Masks zyada se zyada 2^20 hain.

## Code likho

Input padho, `canWin` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-token-race-to-tot-run]]

Time complexity O(2^m · m) hai aur extra space O(2^m) hai.

Aam galti: jawab sirf total se yaad rakhna. Do masks ka total ek ho sakta hai par bache tokens alag, aur jawab alag hote hain.

**Jab state use ho chuki cheezon ka set ho, to bit mask game search ko chhoti table bana deta hai.**
