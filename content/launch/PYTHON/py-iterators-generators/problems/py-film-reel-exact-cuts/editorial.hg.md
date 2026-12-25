## Samasya

**Ek baar chalne wale generator se frames bina koi khoye kaise loge?**

```text
Input       Output
5 3         2 11 2
4 7 2 7 9   yes 4
cut 2       1 5
seek 7
rest
```

`cut 2` 4 aur 7 khinchta hai. `seek 7` 2 aur phir 7 khinchta hai, to chaar frames khinch gaye. `rest` ko sirf 9 milta hai.

## Samasya samjho

- Saari commands usi generator par chalti hain, isliye har ek wahin se shuru hoti hai jahan pichhli ruki.
- Khinchi ginti har nikla frame dikhati hai, wo bhi jo tumne rakha nahi.

> **Note:** size 0 ka cut kuch bhi na khinche.

## Hal tak pahuncho

### Example 1: galti se khoya frame

Frames `3 1 4` aur `cut 1` lo. `for` loop 3 khinch kar rakhta hai, phir 1 khinchta hai, dekhta hai ki list bhar gayi aur break karta hai. Frame 1 gaya, aur khinchi ginti 1 ki jagah 2 batati hai. `next` se ek hi baar maango to 3 khinch kar ruk jaata hai.

**Kyun ye example?** nuksaan is cut mein nahi, agli command mein dikhta hai.

### Brute force

Saare frames list mein rakho aur position badhao. Ye sahi hai, par yahan sirf generator milta hai, aur use list mein daalna sab kuch ek saath khinch leta.

### Optimal

`range(k)` par loop chalao aur andar `next(reel, None)` call karo, taaki khinchne se pehle ginti check ho. Default wapas aaye to ruko. Usi list mein append karo. `seek` ke liye `x in reel` items ek ek khinchta hai aur pehle barabar item ke theek baad ruk jaata hai, yahi maanga gaya hai. Poore run mein har frame ek hi baar khinchta hai.

## Code likho

Input padho, `cut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(k) hai.

Aam galti: `zip(reel, range(k))` saaf dikhta hai par range khaali paane se pehle reel se maang leta hai.

**Generator item wapas nahi deta, isliye utna hi khincho jitna use karoge.**
