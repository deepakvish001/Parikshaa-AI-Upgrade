## Samasya

**Har paani ki request ke liye batao ki kaun sa tanker deta hai, chunne aur refill ke niyam se.**

```text
Input       Output
2 5 3 2     1 2 1 0 2
10 8
5 7 4 6 6
```

Pehle tanker 1 me sabse zyada paani hai, phir tanker 2 me. Dono 3 litre se neeche aakar nikal jaate hain. Request 4 ko koi tanker nahi milta. Tanker 2 request 5 tak full laut aata hai.

## Samasya samjho

- Sirf maujood tankers ginti me hain, aur sirf sabse bhara wala try hota hai.
- Tanker tabhi nikalta hai jab bache litre `r` se strictly kam hon.
- Request `i` me nikalne ke baad wo request `i+T+1` se phir kaam ka hai.

> **Note:** Har tanker barabar requests tak bahar rehta hai, isliye tankers usi kram me lautte hain jisme gaye.

## Hal tak pahuncho

### Example 1: ek tanker jo nikalta aur lautta hai

Ek tanker 10 litre ka lo, `r = 4`, `T = 1` aur requests 7, 2, 5. Wo 7 deta hai, 3 bachata hai aur nikal jaata hai. Request 2 ko koi nahi milta, to 0. Request 3 tak wo full laut aata hai aur 5 deta hai.

**Kyun ye example?** Isse theek `T` requests ka wait aur refill dikhta hai.

### Brute force

Har request par saare tankers me sabse bhara maujood tanker dhoondo. 50000 tankers aur requests me ye 2.5 billion checks hain, bahut slow.

### Optimal

Maujood tankers ko paani ke hisaab se max-heap me rakho, barabari me chhota number pehle. Request `i` se pehle, jinka lautne ka turn aa gaya unhe queue se heap me full paani ke saath daalo. Heap ka top `x` nahi de sakta to 0 likho. Nahi to pop karo, `x` ghatao, aur ya to wapas push karo ya `(i+T+1, j)` queue me daalo.

## Code likho

Input padho, `serveRequests` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fullest-water-tanker-serves-ne-run]]

Time complexity O((m + n) log m) hai aur extra space O(m) hai.

Aam galti: lautne ka turn `i+T` rakhna, jisse tanker ek request pehle aa jaata hai.

**Heap sabse bada chunta hai, aur seedhi queue barabar wait sambhaalti hai.**
