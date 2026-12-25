## Samasya

**Dheemi ya busy service ko kuch baar kaise try karo, bina hamesha wait kiye?**

```text
Input                  Output
2 3 10 5               ok 103 at 38 ; asks 0,8,28 ; cancels 2 ; timers 0
busy 3 never 0 ok 10   fail gone at 4 ; asks 0 ; cancels - ; timers 0
gone 4 ok 1 ok 1
```

Request 1 mein pehla attempt 3 par fail hota hai, to 5 ka pause 8 par khatam. Doosra chup hai aur 18 par cancel. Ab pause 10 hai, aur teesra jawab theek limit par aata hai. Request 2 ko pata chalta hai ki kitaab gayi, aur wo ruk jaati hai.

## Samasya samjho

- `limit` ek attempt ki hai; pauses usme nahi aate.
- `gone` permanent hai; `busy` aur khamoshi par dobara try karna banta hai.

> **Note:** purana attempt baad mein bhi jawab de sakta hai, aur tab kuch nahi badalna chahiye.

## Hal tak pahuncho

### Example 1: do busy jawab

Teen tries, gap 4. Time 2 par busy: 4 ruko, 6 par poochho. 8 par busy: 8 ruko, 16 par poochho. 17 par jawab aaya to request khatam. Wo bhi busy hota to request 17 par fail hoti, bina aur wait ke.

**Kyun ye example?** pause badhta hai, aur aakhri attempt ke baad koi pause nahi.

### Brute force

Har attempt ka time haath se nikaalne se pata chalta hai ki log kya hona chahiye, par asli service par ye nahi chalta, wahan delay pehle se koi nahi jaanta.

### Optimal

Attempts par loop chalao. Har ek mein `ask(k)` call karo aur ek promise banao jo `limit` baad `cancel()` call karke `late` se reject kare. Dono ki race karao aur use `try` mein `await` karo. Success function se return karti hai, aur `finally` phir bhi timer clear karta hai. Fail yaad rakho; `gone` ya aakhri attempt par loop chhodo, warna usi clock se bana `gap * k` ka pause await karo. Loop ke baad yaad rakha error throw karo.

## Code likho

Input padho, `askWithRetry` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * tries) hai aur extra space O(1) hai.

Aam galti: limit wala timer clear karna bhool jaana. Result sahi dikhta hai, par purana timer baad mein us request ko cancel karta hai jo ho chuki.

**Har attempt ki apni deadline, aur sirf dohrane layak failures dohrao.**
