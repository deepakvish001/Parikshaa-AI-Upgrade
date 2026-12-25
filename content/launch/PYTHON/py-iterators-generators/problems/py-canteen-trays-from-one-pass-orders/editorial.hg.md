## Samasya

**Orders ki stream ko trays mein kaise baanto jab use ek hi baar padh sakte ho aur wo shayad kabhi khatam na ho?**

```text
Input     Output
5 0 4 4   2 5 2
2 3 4 0   1 4 4
          2 5 6
          1 4 8
          trays 4
```

Pehli tray do orders mein bhar jaati hai, isliye teesra padhne se pehle chali jaati hai. 4 ghanti ka intezaar karta hai, phir register dohraata hai.

## Samasya samjho

- Line ka teesra number batata hai ki source kahan tak padha gaya, isliye aage padhna dikh jaata hai.
- Ghanti order ki tarah padhi jaati hai, par kabhi tray par nahi jaati.

> **Note:** ek order ek tray bhijwa sakta hai aur phir, `cap` jitna bada hone par, doosri bhi.

## Hal tak pahuncho

### Example 1: ek order se do trays

`cap = 6` aur orders 2, 6 lo. 2 tray par jaata hai. 6 fit nahi hota, to `(1, 2)` jaati hai. Caller dobara maange to 6 judta hai, tray theek full hai, aur `(1, 6)` turant jaati hai, jabki sirf do orders padhe gaye hain.

**Kyun ye example?** isse dikhta hai ki jo order fit nahi hua use rakhna padta hai, aur full wala check uske baad aana chahiye.

### Brute force

Register ke kaafi rounds position se dekho aur khuli tray list mein rakho, har step par use jodo. Chhote input par sahi hai, par badi tray ko har order par dobara jodna quadratic hai.

### Optimal

`orders` par ek `for` loop. Khuli tray ke orders aur plates yaad rakho. Ghanti use bhejti hai; fit na hone par pehle use bhejo; phir order jodo; theek full ho to bhej do. Loop ke baad bacha hua bhejo. Har `yield` loop ko rok deta hai, to zaroorat se pehle kuch nahi padha jaata.

## Code likho

Input padho, `trays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(orders read) hai aur extra space O(1) hai.

Aam galti: `takewhile` se orders lena, jo pehla na fit hone wala order padh kar hamesha ke liye phenk deta hai.

**One-pass stream har value ek hi baar deti hai, isliye haath mein rehte hi uska faisla karo.**
