## Samasya

**Seat check karke har failure ko kaise gino ki caller ko kuch badla na dikhe?**

```text
Input   Output
2 4     taken
.x#     broken seat
x.      no such seat
1 1 2   engine 40
1 1 3   faults 3
1 2 3
2 40
```

Row 1 ki seat 2 `x` hai, to wo li hui hai. Wahan seat 3 `#` hai, jo `invalid_argument` hai. Row 2 mein seat 3 hai hi nahi, to `at()` throw karta hai. Engine fault teesra fault hai.

## Samasya samjho

- Rows aur seats 1 se shuru hote hain, isliye 1 ghatao.
- Throw hua `int` bhi fault hai.

> **Note:** end se ek aage ki position exist nahi karti.

## Hal tak pahuncho

### Example 1: ek shout aur ek galat seat

Ek row `x` lo, phir requests `3 9` aur `1 1 2`. Shout number 9 throw karta hai; handler 1 fault ginta hai aur rethrow karta hai, aur program `shout 9` print karta hai. Doosri request length 1 wali string par `at(1)` maangti hai, jo `out_of_range` throw karta hai; faults 2 ho jaate hain.

**Kyun ye example?** dono kism ek hi handler se guzarte hain aur apna type bachaye rakhte hain.

### Brute force

Har type ke liye alag `catch` likho, har ek mein gino aur rethrow karo. Ye lamba hai, aur jo type list mein nahi, yahan `int`, wo bina gine nikal jaata hai.

### Optimal

`bus.at(row - 1).at(seat - 1)` dono positions check karta hai; negative value bahut bada unsigned number ban kar bhi fail hoti hai. `#` ke liye `invalid_argument` throw karo. `runLogged` mein job ko `try` mein rakho, `catch (...)` se pakdo, 1 jodo aur `throw;` likho. Asli object apne sahi type ke saath udta rehta hai, to caller ke handlers match karte hain.

## Code likho

Input padho, `runLogged` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `const exception& e` pakad kar `throw e;` likhna, jo sirf base part copy karta hai, to caller ko `unknown` dikhta hai.

**Exception aage bhejni ho to bas `throw;` likho.**
