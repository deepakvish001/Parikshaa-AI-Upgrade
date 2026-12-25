## Samasya

**Fixed threads lambi job line kaise chalayein, failure jhelein aur band hone se pehle sab khatam karein?**

```text
Input   Output
3 2     cooks 2
5 7     plates 5 7
        total 12
        together yes
        order kept
```

Sample 2 mein do cooks paanch jobs baantte hain. Job 2 throw karti hai, cook use catch karke agli uthata hai, to baaki chaar phir bhi 16 plates banati hain.

## Samasya samjho

- `submit` sirf line mein daalta hai; wahin job chalane se caller ruk jaata.
- `close` do vaade karta hai: saari jobs ho gayi aur saare cooks chale gaye.

> **Note:** Job lock ke bahar chalni chahiye, warna cooks ek ek karke kaam karte.

## Hal tak pahuncho

### Example 1: jobs baaki, kitchen band

Ek cook, jobs A, B aur C. Cook A uthata hai. B aur C line mein wait karte hain. `close()` flag lagata hai aur `join` mein wait karta hai. Cook A khatam karta hai, line dekhta hai, B milti hai aur chalata hai, phir C. Ab line khaali hai aur flag laga hai, to cook nikalta hai aur `join` laut aata hai.

**Kyun ye example?** Kaam bacha ho to sirf flag se cook nahi rukna chahiye.

### Brute force

Har job ke liye naya thread banane mein queue nahi chahiye, par hazaar orders matlab hazaar threads, aur saath chalne par koi limit nahi.

### Optimal

Ek monitor mein queue aur flag rakho. `submit` job daalta hai aur `notifyAll()` karta hai. Har worker loop karta hai: queue khaali aur flag band ho to wait, phir sabse purani job nikaalo. `null` matlab closed aur khaali, to worker khatam. Job lock chhodne ke baad `try`/`catch` mein chalti hai, to failure sirf usi job ko khata hai. `close` flag lagata hai, sabko jagata hai aur har worker ko `join` karta hai.

## Code likho

Ek `KitchenCrew` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Flag lagte hi worker ko rok dena. Line mein bachi jobs chupchaap kho jaati hain.

**Worker tabhi jaaye jab pool closed ho aur queue khaali.**
