## Samasya

**Har gaon ke liye har reading ka average uske `k` sabse paas ke stations par nikaalo.**

```text
Input                 Output
1                     5.000000 28.000000 2.500000
4 2 3 2 2             35.000000 24.000000 5.000000
0 0 10.0 30.0 1.0
4 0 20.0 28.0 2.0
0 3 0.0 26.0 4.0
10 10 50.0 20.0 8.0
1 1
9 9
```

Gaon (1, 1) ke sabse paas stations 0 aur 2 hain, isliye uski baarish (10 + 0)/2 = 5 hai. 50 mm wala door ka station kuch nahi karta.

## Samasya samjho

- `n` stations, `m` gaon, jagah ke `d` numbers aur `p` readings chaar alag sizes hain.
- Mean har reading ka alag liya jaata hai.
- Jagah poore numbers mein hai, isliye barabar distances sach mein barabar hain aur index wala rule surakshit hai.

> **Note:** Anumaan readings ki range se bahar kabhi nahi jaata: jaani hui values ka mean sabse badi value se upar nahi hota.

## Hal tak pahuncho

### Example 1: chaar stations wali sadak

Stations 0, 5, 9 aur 20 par, baarish 8, 2, 4 aur 40, gaon 6 par aur `k = 3`. Distances 6, 1, 3 aur 14 hain. Stations 1, 2 aur 0 liye gaye: (2 + 4 + 8)/3 = 4.666667.

**Kyun ye example?** 20 wala geela station teen mein nahi aata, isliye uske 40 mm se kuch nahi badalta.

### Brute force

Gaon par loop aur andar Python sort. Das lakh pairs matlab das lakh chhote sum aur lambe sort, kai seconds ka kaam.

### Optimal

Gaon aur stations ko ek ek axis do, taaki ek hi ghatav se saare pairs ban jaayein, shape `(m, n, d)`. Square karke aakhri axis par jodo: `(m, n)`. Stations ke saath sort karo aur `k` columns rakho: `(m, k)`. Is table se `Y` ki rows uthane par `(m, k, p)` milta hai, aur beech wale axis ka mean hi jawab hai, `(m, p)`.

## Code likho

Input padho, `village_weather` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n log n) hai aur extra space O(m n) hai.

Aam galti: Galat axis par mean lena. Agar `m`, `n` aur `p` barabar nikal aayein to koi error nahi aata aur numbers galat hote hain.

**Har line ke paas shape likho; sahi axis wahi hai jise gaayab hona hai.**
