## Samasya

**Ek class jo `async for` ko takes de, aur ek jo `async with` mein camera sambhale, kaise likhein?**

```text
Input            Output
1                cam 1000 4 6 reads 4 end
0 5 4 0 6 -1 9   cameras on 0
```

Sample 1 mein reads 4, 0, 6 aur -1 dete hain. Do takes bahar aate hain, 0 skip hota hai, aur 9 tape par hi rehta hai.

## Samasya samjho

- `read` aur dono switches coroutines hain, isliye har ek ko `await` chahiye.
- Us object ke liye reel ka ant pakka hai.
- Roki gayi reel `async with` block ke andar exception raise karti hai.

> **Note:** har reel ke apne objects hain, aur saari reels ek saath chalti hain.

## Hal tak pahuncho

### Example 1: ek roki gayi reel

Tape 0, 3, 5, -1 lo aur stop number 3. `__aenter__` camera on karta hai. `__anext__` ki pehli call 0 padhti hai, loop karti hai, 3 padhti hai aur return karti hai. Director raise karta hai, `__aexit__` camera off karta hai aur kuch return nahi karta, isliye exception aage jaata hai. Do reads hue aur line `stop` par khatam hoti hai.

**Kyun ye example?** isme skip karna aur jaldi nikalna dono ek saath dikhte hain.

### Brute force

List par seedha loop yahi takes dega, par numbers ek ek await par aate hain, aur caller ko `async for` chahiye. Isliye loop ko object ke andar rehna padta hai.

### Optimal

`__aiter__` object ko hi return karta hai. `__anext__` coroutine hai: jab tak number 0 hai padhta rehta hai, positive number return karta hai, aur -1 par flag set karke `StopAsyncIteration` raise karta hai. Flag set ho to bina padhe turant raise karta hai. `__aenter__` switch await karta hai aur handle return karta hai. `__aexit__` har raaste se bahar jaate waqt chalta hai; uska `None` return exception ko aage jaane deta hai.

## Code likho

Ek `Takes` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total L) hai aur extra space O(total L) hai.

Aam galti: flag bhool jaana, to baad ki request ant ke aage padhti hai; ya `__aexit__` se `True` return karke error kho dena.

**Jo iterator khatam ho gaya wo khatam hi rahe, aur context manager safai kare par kuch chhupaye nahi.**
