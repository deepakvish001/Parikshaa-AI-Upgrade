## Samasya

**`reg.coupons(i)` se liya naam kab copy hona chahiye, aur kab khud register?**

```text
Input     Output
2 3       7
10 4      7
2 1 3     0
1 1 3     11 0
3 2 4 1
```

Student 1 ka sawaal copy par chalta hai aur 7 batata hai. Khana asli number par chalta hai, to wo 10 se 7 hota hai. Gift 4 coupons student 2 se student 1 ko deta hai, aur 11 aur 0 bachte hain.

## Samasya samjho

- `reg.coupons(i)` reference deta hai, isliye usse register badla ja sakta hai.
- Sawaal koi nishaan na chhode, jabki khana aur gift tikne chahiye.
- Mana hui request -1 deti hai aur kuch nahi badalti.

> **Note:** gift ke dono students ek hi ho sakte hain.

## Hal tak pahuncho

### Example 1: khud ko gift

Maan lo ek student ke paas 9 coupons hain aur wo 4 khud ko deti hai. `auto& from` aur `auto& to` ke saath dono naam ek hi number hain. `from -= 4` use 5 karta hai, `to += 4` phir 9. Pehle do copies lo to dono mein 9 hai; 5 aur phir 13 wapas likhne se 4 coupons muft ban jaate hain.

**Kyun ye example?** wahi do lines ka hisaab references se sahi hai aur copies se galat.

### Brute force

Har baar `reg.coupons(i)` poora likho. Sahi hai aur kharcha wahi, har request par ek step, par lines lambi hoti hain aur sawaal ko phir bhi apna alag number chahiye.

### Optimal

Function `int&` return kare tab bhi `auto v = ...` type `int` nikalta hai aur copy banata hai. Sawaal ko yahi chahiye. Khane aur gift ko `auto&` chahiye, jo reference bachata hai. Balance ek baar check karo, kuch badalne se pehle. Phir har request tay steps leti hai.

## Code likho

Input padho, `handle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: khane ke liye `auto` likhna. Compile hota hai, sahi number return karta hai, aur register waisa hi rehta hai, to galti baad mein dikhti hai.

**Sirf `auto` copy karta hai; asli chahiye to `auto&` bolo.**
