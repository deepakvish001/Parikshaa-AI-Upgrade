## Samasya

**Pehli failure ke baad har chal rahi delivery kaise roko, aur pakka karo ki wo sach mein ruk gayi?**

```text
Input    Output
3        stopped 0
5 70 0   ok 41
2 41 0   error 9
3 9 1    bags out 0
```

Postman 1 time 2 par khatam karta hai, to `ok` rehta hai. Postman 2 time 3 par fail hota hai. Postman 0 ko time 5 chahiye, abhi bahar hai, aur cancel hota hai. Uska `finally` function ke return se pehle bag lautata hai.

## Samasya samjho

- Failure apne aap doosre tasks ko nahi rokti.
- `cancel()` `CancelledError` baad mein, task ke agle kadam par deta hai.

> **Note:** khatam ho chuka task apna result rakhta hai, baad mein failure aaye to bhi.

## Hal tak pahuncho

### Example 1: beech wala fail

Times 1, 2 aur 3 hain aur doosra fail hota hai. Time 1 par pehla khatam; `wait` sota rehta hai kyunki success exception nahi hai. Time 2 par wo ek pending task ke saath jaagta hai. Wo task cancel aur await hota hai, tabhi sach mein khatam hota hai.

**Kyun ye example?** isme har nateeje ka ek example hai.

### Brute force

`gather(..., return_exceptions=True)` await karo aur har nateeja batao. Errors pakde jaate hain, par har postman poora round chalta hai, to jinhe rukna tha wo `ok` batate hain.

### Optimal

Har delivery ka task banao aur list rakho. `asyncio.wait` ko `FIRST_EXCEPTION` do; wo tab lautta hai jab koi task raise kare ya sab khatam ho, aur pending set deta hai. Har pending task cancel karo, phir `return_exceptions=True` ke saath await karo, taaki unka `CancelledError` jama ho aur `finally` blocks chalein. Ab har task done hai: `cancelled()` matlab stopped, `exception()` failure deta hai, warna `result()`. `wait` khaali set nahi leta, isliye `n = 0` pehle sambhalo.

## Code likho

Input padho, `run_round` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total time) hai aur extra space O(n) hai.

Aam galti: `cancel()` ke turant baad return karna, jab cancel hue tasks ne apni safai chalayi hi nahi.

**Cancel sirf request hai; use sach banane ke liye await karo.**
