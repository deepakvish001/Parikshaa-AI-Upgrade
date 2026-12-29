## Samasya

**Price book ko un teen operations tak chhota karo jo program istemal karta hai, aur har asli badlaav ki ek line likho.**

```text
Input         Output
5             10
set tea 10    yes
set milk 30   set tea 10, set milk 30, remove tea
get tea
remove tea
log
```

Do price set hote hain aur ek naam hatta hai: teen badlaav, teen lines. Price padhna badlaav nahi hai.

## Samasya samjho

- Kya chahiye ye callers tay karte hain. Yahan wo sab tumhare saamne hain: `set`, `get` aur `remove`.
- Sync ki queue ko koi padhta nahi tha, par wo har badlaav par disk ki ek line leti thi.
- Book usi disk par likhti hai jo use di gayi, isliye do books kabhi nahi milti.

> **Note:** Is niyam ka naam YAGNI hai: you are not going to need it. Feature tab likho jab kisi ko chahiye, usse pehle nahi.

## Hal tak pahuncho

### Example 1: do books wali copy-pen ki dukaan

Shop `a` mein `pen` 4 par set hota hai, phir se 4 par, phir 7 par. Disk par `set pen 4` aur `set pen 7` hain. Shop `b` mein `pen` ko remove karne par jawab `no` hai aur kuch nahi likha jaata.

**Kyun ye example?** Isme dono chup rehne wale case hain: wahi price dobaara, aur wo naam jo hai hi nahi.

### Brute force

Saare purane methods rakho aur queue band karne ka ek switch jodo. Output sahi ho jaata hai, par ab class mein bekaar features bhi hain aur test karne ko ek switch bhi.

### Optimal

Import, sync aur hooks delete karo, phir wo fields jo sirf unke kaam aate the. Bachta hai ek map aur ek disk. Ab naye niyam ki jagah saaf hai: har method pehle map se poochta hai ki kuch badlega ya nahi, aur tabhi likhta hai.

```text
   Program (two shops)
      |  set, get, remove
      v
  PriceBook ------------> «interface» Disk
  prices: name -> price         write(line)
                                   ^
                                   |
                            LogDisk (the program's)
```

## Code likho

Ek `PriceBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(n) hai.

Aam galti: Code ko "baad mein kaam aa sakta hai" keh kar rakhna. Baad mein zaroorat alag nikalti hai, aur tab tak sab ek andaaze ki keemat dete hain.

**Sabse aasaani se badalne wala code wo hai jo likha hi nahi gaya.**
