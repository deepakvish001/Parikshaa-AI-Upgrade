## Samasya

**Char tarah ki requests ke beech aisa map kaise rakhein jisme sirf coupons wale bachche hon?**

```text
Input              Output
6                  3 1
give asha 3        0 1
held ravi          yes 1
pass asha ravi 3   -1 1
spend ravi 5       0 0
spend ravi 3       0 0
held asha
```

Ravi ke baare mein poochne se book nahi badalti. Asha ke saare coupons pass karne se wo hat jaati hai aur ravi judta hai. Phir ravi 5 kharch nahi kar pata aur 3 kar leta hai, jisse book khaali ho jaati hai.

## Samasya samjho

- Print hua size har us naam ko dikha deta hai jo nahi hona chahiye.
- Refused request book ko jaisa tha waisa hi chhodti hai.

> **Note:** khud ko pass karne par balance wahi rehna chahiye.

## Hal tak pahuncho

### Example 1: aakhri coupons

`om` ko 2 coupons do. `spend om 3` refused hai. `pass om om 2` `om` ko hataata hai aur phir 2 ke saath dobara jodta hai. `spend om 2` 0 return karta hai aur naam erase karta hai, to size 0 hai.

**Kyun ye example?** isme refusal, self pass aur erase teeno dikhte hain.

### Brute force

Naam aur number ke pairs ka vector rakho aur har request par scan karo. 2000 requests aur 2000 naam par ye kuch million string comparisons hain, aur hataane ke liye zyada code chahiye.

### Optimal

Key na ho to `book[name]` use bana deta hai, isliye use sirf `give` mein use karo, jahan key chahiye. Baaki jagah lookup `if` ke andar likho: `if (auto it = book.find(name); it != book.end())`. Iterator tab wahin dikhta hai jahan valid hai. `spend` mein kuch na bache to iterator se erase karo. `passCoupons` pehle spend karta hai, fail ho to ruk jaata hai, aur tabhi give karta hai, to refused pass mein receiver kabhi nahi judta.

## Code likho

Input padho, `passCoupons` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log names) hai aur extra space O(names) hai.

Aam galti: balance `book[name]` se padhna: jawab sahi aata hai, par ab zero coupons wala bachcha map mein baitha hai.

**Pehle `if` ke andar hi find karo, aur key tabhi banao jab sach mein chahiye.**
