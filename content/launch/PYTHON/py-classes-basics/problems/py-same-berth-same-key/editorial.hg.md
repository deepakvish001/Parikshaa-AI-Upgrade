## Samasya

**Do alag `Seat` objects ek hi key kaise maane jaayein?**

```text
Input                  Output
6                      ok
book 12001 s1 5 asha   taken by asha
book 12001 S1 5 ravi   asha
who 12001 S1 5         1 1
count                  no
raw 12001 S1 5         12001/S1/5
show 12001 s1 5
```

Doosri booking `S1` likhti hai par `s1` wali pehli ke equal hai, to use asha milti hai. Sirf ek seat poochhi gayi hai, aur tuple seat nahi hai.

## Samasya samjho

- Har command naya object banati hai, to identity bekaar hai.
- Case sirf coach ke liye ignore hota hai.
- Seat ko tuple se compare karne par unequal aana chahiye.

> **Note:** poochhi gayi seats ki ginti kabhi kam nahi hoti.

## Hal tak pahuncho

### Example 1: doosre letters mein cancel

`5 s1 2` asha ke liye book karo. `cancel 5 S1 2` naya object banata hai; uska hash (5, "S1", 2) wala hai, pehle jaisa, aur `==` haan kehta hai, to entry hat jaati hai. Baad mein `who 5 s1 2` `free` print karta hai.

**Kyun ye example?** hatane ke liye hash aur equality dono ka sahmat hona zaroori tha.

### Brute force

Teen values ki lists rakho aur har entry se milao, 3000 guna 3000 tak checks. Kaam chalta hai par class `dict` ya `set` ki koi madad nahi karti.

### Optimal

Coach ko `__init__` mein ek baar capital karo, to aage sab aasaan hai. `__eq__` doosre types ke liye `NotImplemented` lautata hai, warna teeno values compare karta hai. `__hash__` usi tuple ka hash lautata hai, to equal seats ek hi jagah pahunchti hain. Sirf `__eq__` likhne se default hash hat jaata hai aur set `TypeError` deta hai.

## Code likho

Ek `Seat` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `__eq__` mein case ignore karna par hash mein coach ko jaisa type hua waisa lena, jisse dict equal key tak pahunchta hi nahi.

**Equal objects ke hash hamesha equal hone chahiye.**
