## Samasya

**Phaili hui shape ke slope ko asli shape ka slope banao, har cell ki copies ko jodkar.**

```text
Input            Output
2                1 3
2 2 3            11 22 33
1 2 3 10 20 30   2 2 1
1 3              6 60
2 2 3
1 2 3 10 20 30
2 2 1
```

Case 1 mein `(3,)` wala page 2 rows par bichha tha, isliye slope ki dono rows judti hain: 11, 22, 33.

## Samasya samjho

- Shapes right se milayi jaati hain, isliye jo axes nahi hain wo hamesha shuru ke hote hain.
- Size 1 wala axis shape mein rehta hai; jo axis tha hi nahi wo nahi rehta.
- Shape `()` ka matlab hai ki sab kuch ek hi number mein judta hai.

> **Note:** Broadcasting dekhne mein bas memory bachata hai. Slopes ke liye ye asli operation hai, copy karna, aur copy se wapas aane ka matlab hai jodna.

## Hal tak pahuncho

### Example 1: har shelf ki mitti ka daam

Do shelves ke daam 5 aur 8 hain, shape `(2, 1)`, aur har ek 3 pots par laga hai. Wapas aaye slopes shelf ek ke liye 1, 1, 2 hain aur shelf do ke liye 0, 4, 1. Pehla daam 0.1 badhao to result 0.1 + 0.1 + 0.2 = 0.4 badhta hai, isliye uska slope 4 hai. Doosre ka 5 hai. Jawab `[[4], [5]]` hai.

**Kyun ye example?** Ek daam ko haath se hilane par dikhta hai ki copies judti kyun hain, unka average kyun nahi hota.

### Brute force

Har bade cell ke liye har axis par uski jagah nikalo, jahan chhota size 1 hai wahan jagah 0 karo, aur jodo. Ye sahi hai, par 100,000 cells aur 5 axes par Python loop chalta hai.

### Optimal

`extra` un axes ki ginti hai jo chhoti shape mein nahi hain. Pehle `extra` axes par sum karo; ab dono arrays mein axes barabar hain. Phir jin axes ka chhota size 1 hai un sab par `keepdims=True` ke saath sum karo. Agar bada size bhi 1 tha to sum mein ek hi term hai aur kuch nahi badalta, isliye alag case nahi chahiye.

## Code likho

Input padho, `shrink` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N) hai aur extra space O(N) hai.

Aam galti: Gayab axes ke baad ruk jaana. `(4,)` ke saath sab chalta hai, aur `(3, 1)` shape ka pehla page galat shape ka slope paata hai.

**Aage jaate waqt copy karna, wapas aate waqt jodna hai.**
