## Samasya

**Ruka hua ward round aage badhne, rokne ya alarm aane par kaunsa log likhta hai?**

```text
Input   Output
2 4     start
a1 a2   bed a1
next    leave a1
next    bed a2
next    leave a2
next    end 2
        done 2
        done -
```

Pehle ke baad har `next` bed ko checked maanta hai, `leave` log karta hai aur aage jaata hai. Bed `a2` ke baad kuch nahi bacha, isliye `end 2` log hota hai aur call 2 return karti hai.

## Samasya samjho

- `return` aur `throw` usi `yield` par asar karte hain jahan generator ruka hai.
- Jo generator shuru nahi hua uska koi `try` khula nahi, isliye wo kuch log nahi karta.

> **Note:** khatam ho chuka generator `next` par koi value nahi deta.

## Hal tak pahuncho

### Example 1: beech mein stop

Beds `p` aur `r`. Pehla `next` `start` log karke `p` par rukta hai. Doosra `next` `p` ko ginta hai, `leave p` log karta hai aur `r` par rukta hai. Ab `return("tea")`: generator aise chalta hai jaise `yield` ki jagah `return` likha ho. Andar wala `finally` `leave r` log karta hai, bahar wala `end 1`, aur result `done tea` hai.

**Kyun ye example?** dikhata hai ki `yield` ke baad ka code chale bina bhi dono cleanup lines chalti hain.

### Brute force

Haath se flags wala iterator object likho aur cleanup ko `next`, `return` aur `throw` mein dohrao. Wo bhi linear hai, par bed chhodne ke har naye raaste ko log lines ki apni copy chahiye, aur koi ek jaldi bhool jaati hai.

### Optimal

Do `try` block ek ke andar ek lagao. Andar wale mein `yield bed`, phir ginti, alarm ke liye `catch` aur `leave` log karne wala `finally`. Bahar wala loop ko gherta hai aur apne `finally` mein `end` log karta hai. Jo `catch` dobara throw nahi karta wo loop ko chalne deta hai, isliye wahi `throw` call agla bed lauta deti hai.

## Code likho

Input padho, `nightRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(1) hai.

Aam galti: `leave` line ko `finally` ke bajaye `try` block ke baad likhna; phir stop par wo chhoot jaati hai.

**Ruke hue generator ka cleanup `finally` mein hota hai.**
