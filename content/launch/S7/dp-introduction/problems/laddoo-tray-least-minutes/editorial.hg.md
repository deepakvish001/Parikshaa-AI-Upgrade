## Samasya

**n laddoo ko 1 tak laane ka sabse kam total time batao.**

```text
Input       Output
10 2 3 10   10
```

10 se minute 2, 3 aur 10 ke saath best raasta 10, 5, 4, 2, 1 hai, 10 minute ka. Chhota raasta 10, 9, 3, 1 slow mandir wala move do baar leta hai, to 22 minute.

## Samasya samjho

- Aadha karna sirf even ginti par allowed hai.
- Ek tihaai wala move tabhi jab ginti 3 se divide ho.
- n = 1 par jawab 0 hai.

> **Note:** Yahan sabse kam moves aur sabse kam time ek cheez nahi hai. Table saare moves dekhti hai aur sasta rakhti hai.

## Hal tak pahuncho

### Example 1: saat laddoo aur minute 3, 4 aur 5

1 se 6 ke time 0, 3, 5, 7, 10 aur 8 hain. 6 mandir wale move se sasta hai: do laddoo ke 3 aur 5. 7 ke liye sirf ek khana hi move hai, to 8 + 3 = 11.

**Kyun ye example?** Badi ginti chhoti se sasti ho sakti hai: 6 ka time 5 se kam hai, to table andaaze se nahi ban sakti.

### Brute force

Kuch save kiye bina har ginti se saare moves try karo. Wahi gintiyan baar-baar solve hoti hain, aur million se bahut pehle time phat jaata hai.

### Optimal

Har move chhoti ginti par le jaata hai. Isliye x = 2 se n tak `cost[x]` bharo. x - 1 ko a minute ke saath dekho, aur allowed hon to x/2 ko b aur x/3 ko c ke saath. Sabse chhota jod rakho. Har ginti par zyada se zyada teen baar dekhna padta hai.

## Code likho

Input padho, `leastMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:laddoo-tray-least-minutes-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: minute compare kiye bina hamesha sabse bada cut lena.

**Jab greedy choice fail ho sakti hai, to har chhote number ka best jawab rakho.**
