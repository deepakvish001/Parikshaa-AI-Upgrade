## Samasya

**Thread tab tak kaise soye jab tak counter par uske liye kaafi thaliyan na hon?**

```text
Input   Output
4       0
T 2     1
A 1     2 1
A 3     1 2
T 1
```

Student 1 ko 2 chahiye aur ek bhi nahi, isliye wo so jaata hai. Ek thali se kaam nahi banta. Teen aur aane par 4 hain; wo 2 leta hai. Phir student 2 turant 1 leta hai, 1 bachti hai.

## Samasya samjho

- Ginti sirf tumhare do methods se badalti hai.
- Jaage thread ko lock wapas milta hai, par iska matlab ye nahi ki uski maang ab poori ho sakti hai.

> **Note:** `wait` sote waqt lock chhodta hai aur return se pehle wapas leta hai.

## Hal tak pahuncho

### Example 1: ek sone wala, do chhote add

Ek student 4 chahta hai. Cook 2 rakh kar sabko jagata hai. Student dobara check karta hai, sirf 2 paata hai, aur phir so jaata hai. Cook 2 aur rakhta hai. Ab check kehta hai ki 4 kaafi hain, to student chaaron leta hai aur counter khali.

**Kyun ye example?** pehla jaagna bekaar tha, aur ye sirf doosre check se pata chala.

### Brute force

Bina soye ginti baar baar dekhte raho. Isse processor jalta hai aur baaki sab atakte hain; condition isi liye hai ki thread kuch badalne tak so sake.

### Optimal

Ginti object mein rakho aur use `cond` se bachao. `take` `with cond` mein jaata hai, jab tak ginti `k` se kam hai tab tak loop karta hai, loop ke andar `wait` call karta hai, aur phir ghatata hai. `add` `with cond` mein jaakar jodta hai aur `notify_all` call karta hai. Har sone wala apni zaroorat check karta hai. Sirf ek ko jagana kaafi nahi, kyunki jaagne wale ko zyada chahiye ho sakta hai jabki kisi aur ka kaam ban jaata.

## Code likho

Ek `ThaliCounter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q^2) hai aur extra space O(q) hai.

Aam galti: `while` ki jagah `if` likhna, `notify_all` ke bajaye `notify` use karna, ya sirf ye dekhna ki counter khali hai ya nahi.

**Jaagna sirf dobara dekhne ka ishara hai, koi vaada nahi.**
