## Samasya

**Bus ke times ek ek karke kaise doge, aur har travel time tabhi padhoge jab zaroorat ho?**

```text
Input      Output
300 3 3    300
20 15 40   radio 20
           320
           radio 15
           335
```

Pehla sawaal bina kisi message ke 300 deta hai. Doosra 20 padh kar 320, teesra 15 padh kar 335. Sirf teen times maange gaye, isliye 40 kabhi nahi padha jaata.

## Samasya samjho

- `radio` lines aur times ka order batata hai ki har gap kab padha gaya.
- `n` gaps se `n + 1` times bante hain.

> **Note:** ek baar zyada poochna normal hai aur jawab `over` hota hai.

## Hal tak pahuncho

### Example 1: ek halt, teen sawaal

`start = 50` aur ek gap 7 lo. Pehla sawaal body ko pehle `yield` tak chalata hai aur 50 milta hai. Doosra sawaal loop mein jaata hai, 7 padhta hai aur 57 yield karta hai. Teesra aage badhta hai, koi gap nahi milta, aur function khatam, to caller ko value nahi milti.

**Kyun ye example?** har kadam dikhata hai ki function kahan ruka tha.

### Brute force

Har time pehle list mein nikal lo aur baant do. Numbers sahi hain, par pehle jawab se pehle hi saare radio messages sun liye jaate hain.

### Optimal

`yield` wala function call karne par nahi chalta; wo generator deta hai. Har `next` use agle `yield` tak chalata hai. To pehle `start` yield karo, phir `for gap in gaps` likho, gap jodo aur yield karo. Generator jagne par loop ek hi gap leta hai. Loop khatam to function khatam, aur Python khud `StopIteration` raise karta hai.

## Code likho

Input padho, `halt_times` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: current `yield` se pehle agla gap padh lena, ya `list(gaps)` call karna. Totals wahi aate hain par padhna jaldi ho jaata hai.

**Generator agla kaam tabhi karta hai jab tum poocho.**
