## Samasya

**Jab function ko sirf pointer aur count milta hai, to ek string ke bulbs ka total kaise karein?**

```text
Input     Output
2         100
2 40 60   14
2 5 9
```

Dono strings mein do bulbs hain. Function pehli ke liye 40 aur 60 jodta hai aur doosri ke liye 5 aur 9.

## Samasya samjho

- Har call ek string ke liye hai, aur `count` batata hai ki wo kahan khatam hoti hai.
- Badi array mein string ke baad aur numbers hain; unhe nahi jodna.
- Total 10^12 tak ja sakta hai, isliye `long long` chahiye.

> **Note:** function ko bheja gaya array ka naam uske pehle element ka address ban jaata hai.

## Hal tak pahuncho

### Example 1: teen bulbs aur ek bacha hua number

Powers 2, 7 aur 1 wali string lo, to `count` 3 hai. Uske peeche array mein 7777 pada hai. Loop `bulbs[0]`, `bulbs[1]` aur `bulbs[2]` padhta hai, aur total 2, 9, 10 hota hai. Jab `i` 3 banta hai to `i < count` fail hota hai, isliye 7777 kabhi nahi padha jaata.

**Kyun ye example?** string ke theek baad wala number dikhata hai ki loop ek step zyada chale to kya hota hai.

### Brute force

Numbers ko ek ek karke jodo. Kul 20000 bulbs tak ye pehle se tez hai; khatra sirf galat length ka hai.

### Optimal

`main` mein `box` naam poori array hai, aur `sizeof box` uske saare cells ka size hai. `stringTotal` ko bhejte hi parameter ek aam pointer ban jaata hai. Tab `sizeof bulbs` pointer ka size hai, har string ke liye ek jaisa. Isliye length doosre argument mein jaati hai. 0 se shuru karke `i < count` tak chalo aur `bulbs[i]` ko `long long` mein jodo.

## Code likho

Input padho, `stringTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: function ke andar `sizeof(bulbs) / sizeof(bulbs[0])` likhna. Jahan array declare hui wahan chalta hai, function mein nahi: judge par har length ke liye 2 deta hai.

**Pointer ko pata hai array kahan shuru hoti hai, kahan khatam hoti hai ye nahi.**
