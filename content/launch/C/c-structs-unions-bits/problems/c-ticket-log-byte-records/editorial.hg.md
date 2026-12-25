## Samasya

**Fixed byte layout ko structs mein aur wapas kaise badlein, chahe compiler struct ke saath kuch bhi kare?**

```text
Input                      Output
1                          tight
4100000102002b47000001f4   1 500
1                          A G 258 43 -100 4100000102002b47ffffff9c
1 -600
```

Bytes 1 se 4 `00000102` hain, yaani 258, aur bytes 5 se 6 `002b`, yaani 43. Fare `000001f4` 500 hai; 500 mein se 600 ghata kar -100, jo chaar bytes mein `ffffff9c` hai.

## Samasya samjho

- Log mein bytes ka order table tay karti hai, struct nahi.
- Members ka order tumhari marzi hai aur sirf struct ki jagah badalta hai.

> **Note:** fare signed hai, isliye pehla byte `80` ya usse bada ho to fare negative hai.

## Hal tak pahuncho

### Example 1: do bytes wala ek number

Seat ke bytes `01` aur `02` lo. Pehla bada hai, isliye seat 1 guna 256 plus 2, yaani 258. Wapas likhte waqt `seat >> 8` se 1 aur neeche wale byte se 2 milta hai.

**Kyun ye example?** dono ulte karne par 513 aata, jise chhota test pakad leta hai.

### Brute force

`strncpy` se 24 characters kaato aur har field ko `strtoul` se badlo. Chhote tukde par ye saaf aur kaafi tez hai. Lambi log par seedha `sscanf` waisa hi dikhta hai par har call par bacha hua poora log chalta hai.

### Optimal

Bade se chhote order mein members aam machines par koi gap nahi chhodte: 4, 4, 2, 1, 1. Hex digits ka har joda apni do values se byte banta hai. Numbers shift se judte hain, isliye machine ka byte order matter nahi karta. Negative fare ke liye unsigned value ko bina overflow ke wapas badla jaata hai. Decode har character ko ek baar chhoota hai.

## Code likho

Input padho, `decodeLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k + q) hai aur extra space O(k) hai.

Aam galti: struct ko `memcpy` se log mein copy karna, ya log par loop ke andar aisa string function bulana jo ant tak padhe.

**File ka apna layout hota hai; use byte by byte banao aur struct sirf apne program ke liye rakho.**
