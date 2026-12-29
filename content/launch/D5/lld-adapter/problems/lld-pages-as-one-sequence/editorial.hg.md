## Samasya

**Pages ko ek sequence ki tarah padho, aisi class mein jo ab bhi purani reader hai, aur kam se kam load karo.**

```text
Input                            Output
6                                6
open bus 2 6 b1 b2 b3 b4 b5 b6   b1
size bus                         b2 b3 b4 b5
get bus 0                        none
take bus 1 4                     b3 b4
get bus 6
page bus 2
```

Chhe items do do ke teen pages par hain. Jagah 1 page 1 ka doosra item hai, aur wahan se chaar items page 3 tak jaate hain.

## Samasya samjho

- Jagah `p` page `p / size + 1` par position `p % size` par hai.
- `size()` ko ek hi page chahiye, kyunki baaki saare bhare hain.
- Purane program ko wahi object milta hai aur use kuch pata nahi chalna chahiye.

> **Note:** Ye class adapter hai: inherit karke wo khud purani reader hai, jabki object adapter ek reader ko rakhta.

## Hal tak pahuncho

### Example 1: library ki list

3 ke pages aur 5 kitaabein: `r s t`, phir `u v`. `get(4)` page 2 load karta hai aur `v` deta hai. `size()` ko page 2 rakha hua milta hai aur wo 3 + 2 = 5 deta hai. `take(2, 2)` ko jagah 2 aur 3 chahiye, wo sirf page 1 load karta hai aur `t u` deta hai.

**Kyun ye example?** Har step wahi page istemal karta hai jo pichhle ne rakha tha.

### Brute force

Constructor mein saare pages ek list mein load kar lo. Jawab sahi hain, aur jise pehla item chahiye tha usne har page ka intezaar kiya.

### Optimal

Ek private method page deta hai aur sirf pehli baar load karta hai. `take` apni jagahon par chalta hai, aakhri page ke ant par kata hua, aur items nayi list mein copy karta hai. `get` ek item ka `take` hai. Inherit kiye hue methods waise hi rehte hain, isliye purana program wahi dekhta hai jo hamesha dekhta tha.

```text
   the old program          the new program
         |                        |
         v                        v
    PageReader               «interface» Rows
    pageSize, pageCount      size, get, take
    loadPage                      ^
         ^                        |
         |  inherits              |  implements
         +------- PagedRows ------+
                  kept: page number -> items
```

## Code likho

Ek `PagedRows` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(count) for a take hai aur extra space O(k) at most hai.

Aam galti: `loadPage` ko override karke usme pages rakhna. Ek method bachta hai, aur class un logon ke liye badal jaati hai jinhone kabhi maanga nahi tha.

**Purani cheez banne ke liye inherit karo, nayi banne ke liye methods jodo, aur beech mein kuch mat badlo.**
