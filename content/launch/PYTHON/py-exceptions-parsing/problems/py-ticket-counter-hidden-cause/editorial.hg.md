## Samasya

**Bahut saare alag low-level errors ek `BookingError` kaise banein jo yaad rakhe ki asal mein kya fail hua?**

```text
Input      Output
2 3        360
agra 120   unknown station <- KeyError
pune 300   bad seat count <- ValueError
agra 3
delhi 2
pune two
```

`agra 3` theek hai, `3 * 120 = 360`. `delhi 2` par `fares["delhi"]` lookup `KeyError` deta hai. `pune two` par `int("two")` `ValueError` deta hai. Dono ko wrap karke wajah ke roop mein rakha jaata hai.

## Samasya samjho

- Paanch checks ka order zaroori hai: do galtiyon wali request sirf pehli batati hai.
- `long request` aur `no seats` tumhare apne faisle hain, inke peeche koi Python error nahi.
- Number kya hai ye `int()` tay karta hai, isliye `+2` aur `007` number hain.

> **Note:** bina argument wala `split()` kai spaces aur khaali line bhi sambhal leta hai.

## Hal tak pahuncho

### Example 1: do galtiyon wali request

Table `kota 80` lo aur request `kotaa two`. Do words hain, to pehle do checks paas. `kotaa` ka lookup `KeyError` deta hai, aur hum `BookingError("unknown station") from e` raise karte hain. Seat wala word padha hi nahi jaata, halaanki wo bhi galat hai.

**Kyun ye example?** dikhta hai ki pehla check jeetta hai aur uska apna error wajah banta hai.

### Brute force

Har cheez karne se pehle `if` se check karo, aur `__cause__` mein haath se naya error object daalo. Chalta hai, par tab wajah nakli hoti hai jismein asli failure ka message ya traceback nahi, aur har check wahi dohrata hai jo Python pehle se karta hai.

### Optimal

Risky kaam karo aur bilkul usi ka error pakdo. `words[0]` aur `words[1]` nikalna ek `try` mein jo `IndexError` pakde, lookup ek mein jo `KeyError` pakde, aur `int()` ek mein jo `ValueError` pakde. Har handler `raise ... from e` likhta hai, jo `__cause__` set karta hai. Chhote `try` blocks order saaf rakhte hain aur kisi doosre bug ko nahi chhupate.

## Code likho

Input padho, `fare_for` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) per request hai aur extra space O(n) hai.

Aam galti: naya error `from e` ke bina raise karna. Python purane ko context mein dikhata hai, par `__cause__` `None` rehta hai.

**Error ko apni bhasha mein badlo, aur asli wale ko `from` se saath rakho.**
