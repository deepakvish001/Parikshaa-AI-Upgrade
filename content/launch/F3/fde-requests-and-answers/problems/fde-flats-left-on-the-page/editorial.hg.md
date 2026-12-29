## Samasya

**Har jawab ke baad tay karo ki page naya number le, number hata de, ya purana hi rakhe.**

```text
Input
1
{"old": 14, "answers": [{"status": 200, "body": "{\"available\": 12}"}, {"status": 503, "body": "Service down"}, {"status": 200, "body": "{\"available\": 11}"}]}

Output
{"shown": [12, 12, 11]}
```

Page 14 se shuru hota hai. Pehla jawab 200 hai aur 12 laata hai, 503 kuch nahi badalta, aur aakhri 200 se 11 aata hai.

## Samasya samjho

- `status` batata hai ki jawab kis tarah ka hai, aur `body` ka matlab uske baad hi banta hai.
- `None` ka matlab page par koi number nahi, jo `0` yaani sab bik gaya se alag hai.
- `old` wo hai jo buyer abhi dekh raha hai, aur wo andaaze se behtar hai.

> **Note:** Asli portal mein aakhri sahi jawab ka time bhi rakhte hain, taaki pichhle hafte ka number taaza bankar na dikhe.

## Hal tak pahuncho

### Example 1: ek chhota project, bheed wala Sunday

Page par 5 hai. 429 aata hai aur body `{"available": 0}` hai: 5 rakho. 200 aata hai 4 ke saath: 4 dikhao. 404 aata hai: koi number mat dikhao.

**Kyun ye example?** Teeno raaste ek ek baar chalte hain, aur lalchaane wala `0` galat status ke saath aata hai.

### Brute force

Har ghante ke liye peeche jaakar aakhri 200 ya 404 dhoondo aur usi se number lo. Jawab sahi aate hain, par wahi purane jawab baar baar padhe jaate hain.

### Optimal

Body chhoone se pehle `status` dekho. 200 par JSON kholo aur `available` return karo. 404 par `None` return karo. Baaki har haal mein `old` return karo. Fail hui call ki body kabhi parse nahi hoti, isliye web page ya khaali text program ko tod nahi sakta.

## Code likho

Input padho, `page_after` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per answer hai aur extra space O(1) hai.

Aam galti: Pehle body kholna, kyunki usmein sahi naam wala field hai. Error wale jawab mein bhi wahi field ho sakta hai, aisi value ke saath jo kisi ne gini hi nahi.

**Status batata hai ki padhne layak kuch hai bhi ya nahi.**
