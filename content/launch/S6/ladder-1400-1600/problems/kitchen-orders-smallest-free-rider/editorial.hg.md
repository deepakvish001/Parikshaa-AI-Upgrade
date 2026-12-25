## Samasya

**Har order ke liye batao ki kaun sa rider use leta hai.**

```text
Input   Output
2 4     1 2 2 1
0 10
1 3
2 5
12 1
```

Order 1 rider 1 ko aur order 2 rider 2 ko milta hai. Order 3 minute 2 par aata hai par dono busy hain, to wo minute 4 par rider 2 ke saath shuru hota hai. Minute 12 par dono free hain aur order 4 rider 1 leta hai.

## Samasya samjho

- Rider `s + d` par phir free hota hai, aur usi minute me naya order shuru kar sakta hai.
- Orders usi kram me shuru hote hain jisme aaye.
- Free rider number se chuna jaata hai, is se nahi ki wo kitni der se khaali hai.

> **Note:** Ek hi waqt par do alag kram chahiye: rider number ke hisaab se aur khatam hone ke minute ke hisaab se.

## Hal tak pahuncho

### Example 1: do riders aur ek rukne wala order

2 riders lo aur orders (0, 6), (0, 2), (1, 1), (7, 3). Pehle do orders rider 1 aur rider 2 lete hain. Order 3 ke waqt dono busy hain, to clock 2 par chali jaati hai aur rider 2 use 3 tak leta hai. Minute 7 par dono free hain, aur order 4 rider 1 leta hai.

**Kyun ye example?** Isme ek wait bhi hai aur ek aisa pal bhi jab do riders saath me free hain.

### Brute force

Har rider ka dobara free hone ka waqt rakho aur har order par sabko dekho. 100000 riders aur 50000 orders me ye 5 billion checks hain, bahut slow.

### Optimal

Free rider numbers ka ek min-heap rakho, aur busy riders ka doosra min-heap khatam hone ke minute par. Ek clock rakho jo peeche nahi jaati. Har order par clock ko uske aane ke waqt tak badhao. Koi rider free na ho to sabse jaldi khatam hone wale minute par jao. Clock tak khatam kar chuke har rider ko free heap me daalo. Phir sabse chhota free number lo aur use busy me daal do.

## Code likho

Input padho, `assignRiders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kitchen-orders-smallest-free-r-run]]

Time complexity O((n + k) log k) hai aur extra space O(k) hai.

Aam galti: us rider ko lena jo sabse pehle free hua tha. Zaroori nahi ki uska number sabse chhota free number ho.

**Ek heap batata hai agla kaun khatam karega, doosra batata hai kise chuno.**
