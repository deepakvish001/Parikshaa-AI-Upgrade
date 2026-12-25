## Samasya

**K kits ke saath wo sabse kam tests nikalo jo hamesha beemar haathi bata dein.**

```text
Input   Output
4 3 1   3
1100
1000
0010
```

Ek kit ho to har positive result par khoj khatam honi chahiye, to vet ek ek haathi alag karta hai aur 3 tests lagte hain.

## Samasya samjho

- Tray haathiyon ka ek set hai, bit mask me rakha.
- Positive result me ek kit jaati hai; negative me sirf ek test.
- Jawab sabse achhe plan ki worst case depth hai.

> **Note:** Ek hi haathi ho to kuch test nahi karna.

## Hal tak pahuncho

### Example 1: chaar haathi, do kits

Trays {1, 2}, {1} aur {3}. Pehle {1, 2} test karo. Positive ho to ek kit bachti hai aur {1} 1 aur 2 ko alag karta hai. Negative ho to {3} 3 aur 4 ko alag karta hai. To 2 tests.

**Kyun ye example?** Isse dikhta hai ki kits ki ginti se plan kaise badalta hai.

### Brute force

Har tray try karo aur dono results par recursion chalao. Wahi suspects ka set baar baar solve hota hai, bahut zyada baar.

### Optimal

Sirf suspects ka set aur kits ki ginti maayne rakhti hai. k = 1 se K aur badhte sets ke liye, har wo tray try karo jo S ko A aur B me baante, aur 1 + max(best[k-1][A], best[k][B]) lo. Dono sets S se chhote hain, to pehle se taiyaar hain. 0 kits par sirf akela suspect solved hai.

## Code likho

Input padho, `fewestTests` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sick-elephant-few-test-kits-run]]

Time complexity O(K · m · 2^n) hai aur extra space O(2^n) hai.

Aam galti: Sabse barabar split chunna. Barabar tray positive side me bada group chhod sakti hai jiske liye kits kam hon.

**Jab jawabon ki keemat alag ho, to split ke dono taraf do alag states hain.**
