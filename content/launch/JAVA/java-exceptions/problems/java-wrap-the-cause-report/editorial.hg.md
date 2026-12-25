## Samasya

**Har level par error mein apni jaankari kaise jodein bina pehli wajah khoye?**

```text
Input                    Output
3                        agra > pune : ArithmeticException
3 agra 5 pune 0 kota 7   sent
2 delhi 4 surat 2        patna : NumberFormatException
1 patna lost
```

Pehli chitthi agra paar karti hai, phir pune zero se divide karta hai. Pune use wrap karta hai, agra phir se wrap karta hai, isliye report mein agra, pune aur arithmetic error aata hai.

## Samasya samjho

- Raaste ka har office ek `DeliveryException` jodta hai, wo bhi jahan error hui.
- Raasta chain ke upar se neeche padha jaata hai.

> **Note:** fail hone wale office ke baad ke offices nahi dikhte.

## Hal tak pahuncho

### Example 1: doosre office par word

Office `a` code 2 aur `b` code `q` lo. `a` divide karke `b` ko call karta hai. `q` parse karne par `NumberFormatException` aati hai; `b` use wrap karta hai. Wo wrapped exception `a` ke `try` ke andar wali call se nikalti hai, to `a` ek baar aur wrap karta hai. Neeche utarne par `a`, phir `b`, phir number error: `a > b : NumberFormatException`.

**Kyun ye example?** isme do wrappers hain, isliye sirf ek cause padhna kaafi nahi.

### Brute force

Path ki string banao, aage pass karte jao, aur error ki jagah print karo. Print to ho jaata hai, par caller ko koi exception object nahi milta aur wajahon ki parat kho jaati hai.

### Optimal

`Exception` ka ek constructor `(String message, Throwable cause)` hai. Apni class se use call karo. Har level apna kaam aur andar wali call ek `try` mein rakhta hai, kuch bhi pakadta hai, aur uske upar nayi `DeliveryException` throw karta hai. Report ke liye jab tak object `DeliveryException` hai, `getCause()` follow karo. Jo pehla object wo nahi hai, wahi asli wajah hai.

## Code likho

Input padho, `deliver` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total offices) hai aur extra space O(k) hai.

Aam galti: sirf message wali nayi exception throw karna, jisse asli error hamesha ke liye chali jaati hai.

**Error ko wrap karo to purani wali ko cause mein zaroor do.**
