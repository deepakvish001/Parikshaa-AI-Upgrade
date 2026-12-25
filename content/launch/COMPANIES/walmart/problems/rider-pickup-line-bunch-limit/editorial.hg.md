## Samasya

**Har serve par batao kaunsa rider jaata hai, jab ek app ke riders limited size ke bunches me khade hote hain.**

```text
Input                 Output
10 2                  1 3 2 4 5
7 3 7 7 0 7 0 0 0 0
```

Limit 2 ke saath riders 1 aur 3 ek bunch me hain aur rider 2 unke peeche hai. Rider 4 bhare bunch me nahi ja sakta, to wo rider 2 ke peeche khada hota hai, aur rider 5 uske saath judta hai.

## Samasya samjho

- Event `0` sabse aage wale rider ko hataata hai, aur `g > 0` app `g` ka rider jodta hai.
- Sirf app ka sabse naya bunch rider le sakta hai.
- Rider ko number aate hi milta hai, to number jaane ka kram nahi hai.

> **Note:** Limit abhi wait kar rahe riders ginti hai, wo sab nahi jo kabhi us bunch me khade the.

## Hal tak pahuncho

### Example 1: ek bunch jisme phir jagah banti hai

Limit 2 aur events 5, 5, 8, 0, 5, 0, 0 lo. Riders 1 aur 2 app 5 ka bunch banate hain, aur app 8 ka rider 3 peeche khada hai. Rider 1 jaata hai. App 5 ke rider 4 ko apne bunch me sirf ek rider milta hai, to wo judta hai. Serves 1, 2, 4 dete hain.

**Kyun ye example?** Aage wale bunch se ek rider gaya tha, to wo naya rider le sakta tha, aur wo rider app 8 se aage pahunch gaya.

### Brute force

Riders ki ek lambi list rakho aur har arrival par usme dhoondho. 100000 events aur lambi line me ye billions of steps leta hai.

### Optimal

Bunches ka kram kabhi nahi badalta: naye peeche aate hain aur sirf aage wala chhota hota hai. Isliye bunches ki queue rakho, jahan har bunch khud riders ki queue hai (C me linked list). Har app ka sabse naya bunch bhi yaad rakho. Arrival par agar us bunch me kam se kam 1 aur `c` se kam riders hain to judo, warna naya banao. Serve par aage wale bunch ka pehla rider lo aur khaali hone par bunch hata do. Har event constant kaam hai.

## Code likho

Input padho, `serveOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rider-pickup-line-bunch-limit-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: aise bunch me jodna jo line se ja chuka hai. Usme 0 riders hain, jo limit se kam hai, aur rider kho jaata hai.

**Jab log sirf tay jagah par judte hain aur aage se jaate hain, to queues ki queue kaafi hai.**
