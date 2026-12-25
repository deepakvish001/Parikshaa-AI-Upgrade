## Samasya

**Ek value ko steps ki list se kaise guzaarte ho jab koi bhi step baad mein jawab de sakta hai?**

```text
Input        Output
100 3        counter 1 got 100
add 50 2     counter 2 got 150
take 30 0    counter 3 got 120
limit 90 1   final 90
```

Thali 100 se shuru hoti hai. Pehla counter use promise ke through 150 banata hai, isliye doosra wait karta hai aur 150 paata hai, promise nahi. Wo 120 deta hai, aur 90 ki limit use kaat deti hai.

## Samasya samjho

- Counter number ya promise dono return kar sakta hai; `then` dono ko sahi sambhalta hai.
- Har counter ko apne se pehle wale ka number dikhna chahiye, aur ho sakta hai koi counter hi na ho.

> **Note:** `then` ek naya promise return karta hai, aur agle step ko wahi naya promise use karna hai.

## Hal tak pahuncho

### Example 1: do counters

10 gram se shuru karo, counters hain "add 5, baad mein" aur "take 3". Chain 10 ke promise se shuru hoti hai. Pehla `then` counter 1 ko 10 ke saath call karta hai, jo 15 ka promise return karta hai. Callback ne promise return kiya, isliye naya promise uska wait karta hai. Doosre `then` ko 15 milta hai aur wo 12 return karta hai.

**Kyun ye example?** ye dikhata hai ki wait chain khud karti hai, bina timer aur bina extra variable ke.

### Brute force

Haath se `then` ke andar `then` likh sakte ho, har counter ke liye ek level. Padhne mein bura hai, aur jab counters ki ginti run time par hi pata chale to kaam nahi karta.

### Optimal

Ek variable rakho jismein latest amount ka promise ho. Har counter ke liye use `tray.then(g => counter(g))` set karo. Loop sirf chain banata hai; counters baad mein ek ek karke chalte hain, jaise jaise pehle wala promise fulfil hota hai. Koi counter na ho to variable `start` ka fulfilled promise hi rehta hai. Har counter ke liye ek step ka kaam hai.

## Code likho

Input padho, `passThali` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: `tray.then(...)` likhna par result store na karna, to har counter start par latakta hai aur koi kisi ka wait nahi karta.

**Chain tabhi badhti hai jab tum `then` ka diya hua promise sambhaal kar rakhte ho.**
