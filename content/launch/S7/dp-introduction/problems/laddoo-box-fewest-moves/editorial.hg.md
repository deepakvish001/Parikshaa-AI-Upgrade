## Samasya

**n laddoo ko 1 tak laane ke sabse kam moves batao.**

```text
Input   Output
10      3
```

10 se best raasta 10, 9, 3, 1 hai. Pehle ek laddoo khane se do bade cut khul jaate hain, to 3 moves kaafi hain.

## Samasya samjho

- Aadha karna sirf even ginti par allowed hai.
- Ek tihaai wala move tabhi jab ginti 3 se divide ho.
- n = 1 par jawab 0 hai.

> **Note:** Sabse bada cut chunna chaalaak lagta hai par galat hai. Table saare moves dekhti hai aur best rakhti hai.

## Hal tak pahuncho

### Example 1: saat laddoo

1 se 6 ke jawab 0, 1, 1, 2, 3, 2 hain. 7 ke liye sirf ek khana hi move hai, to 1 + 2 = 3.

**Kyun ye example?** Ek hi choice wali ginti ko bhi pehle ke jawab chahiye.

### Brute force

Kuch save kiye bina har ginti se saare moves try karo. Wahi gintiyan baar-baar solve hoti hain, aur million se bahut pehle time phat jaata hai.

### Optimal

Har move chhoti ginti par le jaata hai. Isliye x = 2 se n tak `moves[x]` bharo. x - 1 dekho, aur allowed hon to x/2 aur x/3 bhi. Inme sabse chhota lo aur 1 jodo. Har ginti par zyada se zyada teen baar dekhna padta hai.

## Code likho

Input padho, `fewestMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:laddoo-box-fewest-moves-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: fit hote hi hamesha ek tihaai le lena.

**Jab greedy choice fail ho sakti hai, to har chhote number ka best jawab rakho.**
