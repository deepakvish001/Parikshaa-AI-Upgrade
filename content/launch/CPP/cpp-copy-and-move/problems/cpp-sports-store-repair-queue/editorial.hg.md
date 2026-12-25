## Samasya

**Kaunsi queue ek careful vector ki tarah badhti hai aur throw karne wali copy jhel leti hai?**

```text
Input   Output
3       1 1 0 1 7
1 0 7   2 2 0 2 7
1 0 8   1 1 1 0 5
2 1 5   7 8
        5
```

Queue capacity 0 se shuru hoti hai, pehle bat ke liye 1 aur doosre ke liye 2 ho jaati hai, jisme pehla bat move hota hai.

## Samasya samjho

- Copies aur moves item types ginte hain, isliye har extra wali dikh jaati hai.
- Growth par net sirf copy ho sakta hai, kyunki uska move koi waada nahi karta.

> **Note:** queue ke net ko move karke phir throw hone par use wapas nahi kiya ja sakta.

## Hal tak pahuncho

### Example 1: fail hui growth

Capacity 2 wali bhari queue mein nets 4 aur 5 hain, aur net 9 ki copy add hoti hai. 4 jagah ka naya array alag banta hai. Pehle net 9 jagah 2 mein copy hota hai, phir 4 aur 5 jagah 0 aur 1 mein. Maano 5 ki copy throw kare: naya array delete hota hai, purana sirf padha gaya tha, aur queue mein 4 aur 5 capacity 2 ke saath hain.

**Kyun ye example?** aakhri risky step se pehle kuch badla hi nahi jaata.

### Brute force

Har bhare add par ek jagah aur allocate karo. Sahi hai, par 30000 items bharne mein lagbhag 450 million transfers hote hain.

### Optimal

Array, capacity, front index aur size rakho. Badhne ke liye double karo, naya item naye array ki jagah `n` par rakho, phir item `i` ko `(head+i) % cap` se `std::move_if_noexcept` se le jaao. Tabhi purana array delete karo aur front 0 karo. Naya item pehle rakhne se `add(front())` safe rehta hai, aur bats ke liye fail hui copy kisi bat ke jaane se pehle hoti hai.

## Code likho

Ek `LoanQueue` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) on average hai aur extra space O(n) hai.

Aam galti: pehle purane items move karna aur phir naya copy karna; tab `front()` pehle hi khali ho chuka hota hai.

**Jo bhi fail ho sakta hai wo kuch badalne se pehle karo.**
