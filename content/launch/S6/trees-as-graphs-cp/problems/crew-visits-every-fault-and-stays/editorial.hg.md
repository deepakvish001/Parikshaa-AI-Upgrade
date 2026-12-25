## Samasya

**Depot se sabse chhota safar dhoondho jo har fault par jaaye aur kahin bhi khatam ho.**

```text
Input   Output
6 1 3   24
3 5 4
1 2 2
2 3 3
2 4 4
1 5 6
5 6 9
```

Joint 5 tak 6 m, joint 3 tak 5 m, joint 4 tak 6 m. Van 3 aur 4 wali branch me jaakar lautti hai, phir 5 tak: 24 m.

## Samasya samjho

- Sirf un cables ki zaroorat hai jo kisi fault ke raaste me hain.
- Wapsi ke saath har zaroori cable do baar chalti hai.
- Fault par khatam karne se wahan se ghar ka raasta bachta hai.

> **Note:** Tree me do joints ke beech ek hi raasta hai, to zaroori cables taali nahi ja sakti.

## Hal tak pahuncho

### Example 1: do branches par do fault

Depot 1 se 2 tak 3 m aur 3 tak 10 m, faults 2 aur 3 par. Wapsi ke saath 26 m. Joint 3 par khatam karo to 10 m bachte hain, 16 m. 2 par khatam karne se sirf 3 m bachte.

**Kyun ye example?** Isse dikhta hai ki best aakhri fault sabse door wala hai.

### Brute force

Har cable ke aage wale hisse me fault dhoondho. Ye lagbhag n square steps hai, 40000 joints ke liye bahut slow.

### Optimal

`s` par root karo aur doori nikaalo. Sabse door joints se upar, joint ko mark karo agar wo ya uske neeche kuch faulty hai. Har marked joint ke upar wali cable ka double jodo. Faults me sabse badi doori ghatao.

## Code likho

Input padho, `crewMetres` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crew-visits-every-fault-and-st-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse door joint ki doori ghatana chahe uspar fault na ho.

**Wapsi wala tour banao, phir ghar ka sabse lamba raasta hata do.**
