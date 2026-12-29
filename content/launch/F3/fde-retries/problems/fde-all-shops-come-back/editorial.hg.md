## Samasya

**Har dukaan ko wapas aane ka apna second do, aur batao ki sabse bhara second kitna bhara hoga.**

```text
Input
1
{"base": 4, "top": 60, "limit": 1, "shops": [{"shop": "Asha", "failed_at": 100, "tries": 1, "draw": 200, "retry_after": null}, {"shop": "Raja", "failed_at": 100, "tries": 2, "draw": 999, "retry_after": null}, {"shop": "Lotus", "failed_at": 100, "tries": 1, "draw": 399, "retry_after": null}]}

Output
{"back": {"Asha": 101, "Lotus": 101, "Raja": 108}, "busiest": [101, 2], "refused": 1}
```

Asha aur Lotus dono 101 par aate hain, jabki unke draw alag hain, kyunki 4 ki window mein baantne ko sirf paanch second hain. `limit` 1 hai, isliye do mein se ek mana hoti hai.

## Samasya samjho

- Window usi dukaan ki failures se badhti hai, sab dukaanon ki nahi.
- `window + 1` isliye hai ki 0 ka wait aur poori window ka wait dono ho sakte hain.
- `refused` har bhare second ko jodta hai, sirf sabse bhare ko nahi.

> **Note:** Draw input mein diye hain, taaki support ek shaam ko dobara chala kar dekh sake. Asli program mein wo random generator se aate hain.

## Hal tak pahuncho

### Example 1: paanch dukaanein, limit 2

Seconds 7, 7, 7, 9, 9. Sabse busy 7 hai, teen dukaanon ke saath. 7 par ek call mana hoti hai aur 9 par koi nahi, kyunki do chalti hain.

**Kyun ye example?** Ye busy second aur zyada hi busy second ka farq dikhata hai.

### Brute force

Har second ke liye saari dukaanein phir se dekho aur gino. 1000 dukaanon par ek shaam mein das lakh baar dekhna pad sakta hai, aur report kai plans ke liye banti hai.

### Optimal

Har dukaan ka second ek baar nikalo. Seconds ko `Counter` mein gino. Sabse busy wo hai jo "pehle zyada dukaanein, phir pehla second" ke hisaab se sabse aage hai, aur mana hui calls har ginti ka `limit` se upar wala hissa hain. Sab kuch ek hi baar padha jaata hai.

## Code likho

Input padho, `come_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: 0 aur `retry_after` ke beech draw karna. Courier ne kaha "30 second se pehle nahi", aur aadhi dukaanein 15 par hi aa jaati hain. Spread maange gaye time ke baad lagta hai.

**Badhta wait ek caller ko tameez sikhata hai; draw poori bheed ko.**
