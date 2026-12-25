## Samasya

**Sabse sasta staff wale towers ka set chuno jisme har tower do hand-overs ke andar staff paaye.**

```text
Input          Output
6              14
1 1 2 3 3 5
10 3 4 9 9 9
```

Tower 1 khud ko saunpta hai to usko staff chahiye. Phir tower 3 par staff baaki sab cover karta hai.

## Samasya samjho

- Safety hand-overs ke saath aage dekhti hai, peeche kabhi nahi.
- Har tower ka ek hi agla tower hai, to map kuch loops aur un par latke trees hai.
- Jo tower khud ko saunpta hai usko staff chahiye.

> **Note:** Tower ke liye bas ye matter karta hai ki pehla staffed tower kitna aage hai: 0, 1 ya 2.

## Hal tak pahuncho

### Example 1: ek loop par chhoti tail

1 aur 2 ka loop, tower 3, 1 ko saunpta hai. Costs 6, 4, 1. Tower 2 par staff 4 me: tower 1 ek door, tower 3 do door. To jawab 4 hai, chahe tower 3 sasta ho par wo aur kisi ko cover nahi karta.

**Kyun ye example?** Isse dikhta hai ki sasta leaf aksar bekaar hai, kyunki koi peeche nahi dekhta.

### Brute force

Towers ka har set try karo. 50000 towers par 2^50000 sets hain.

### Optimal

Har tower ke tree ke liye teen costs rakho: doori 0, 1 aur 2. Jo tower `p` ko saunpta hai uski doori 0 ya `p` ki doori se ek zyada honi chahiye. Isliye doori 0 me child ke 0 aur 1 ka chhota, doori 1 me 0 aur 2 ka chhota, aur doori 2 me sirf child ka 0 judta hai. Towers leaves se khatam karo. Loop me ek tower ki doori baari baari 0, 1 aur 2 fix karo, usi rule se loop ulta chalo, aur sabse sasta rakho.

## Code likho

Input padho, `cheapestStaff` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-staff-within-two-handove-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: loop ko line maan lena aur aakhri se pehle tower ka link bhool jaana.

**Har node ka ek agla node matlab trees aur loops: trees solve karo, phir loop ke ek node ki kuch states try karo.**
