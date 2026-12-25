## Samasya

**Wo jodiyan gino jo sabse chhote total wale kam se kam ek plan me aati hain.**

```text
Input   Output
3       5
1 2 9
2 3 9
9 9 1
```

Do plans 5 par barabar hain. Dancers 1 aur 2 dresses 1 aur 2 badal sakte hain, chaar jodiyan, aur dancer 3 hamesha dress 3 leta hai.

## Samasya samjho

- Sawaal saare best plans ke baare me ek saath hai, kisi ek ke nahi.
- Kam cost wali jodi bhi kisi best plan me na ho, aisa ho sakta hai.
- Count n aur n squared ke beech hota hai.

> **Note:** Hungarian method ke numbers u aur v kabhi kisi jodi ki cost se bade nahi hote, aur un sabka jod best total hai.

## Hal tak pahuncho

### Example 1: teen ka chakkar

Zero jodiyan (1,1), (1,2), (2,2), (2,3), (3,3) aur (3,1) hain, baaki sab 9. Ek best plan diagonal hai. Koi do dancers swap nahi kar sakte, par teeno gol me dresses aage de sakte hain, wo bhi free. To chheh zero jodiyan ginti hain.

**Kyun ye example?** Total wahi rakhne wala badlav ek saath kai dancers ka ho sakta hai.

### Brute force

Saare n factorial plans try karo aur best wale plans ki jodiyan jama karo. 10 dancers ke aas paas ye namumkin ho jaata hai.

### Optimal

Ek assignment solve karo aur u, v rakho. Plan theek tab best hai jab uski saari jodiyan tight hon, cost = u + v. Dancer i se us dancer tak arrow banao jiske paas i ki koi tight dress hai. Tight jodi best plan me tab hai jab wo dancers gol me dresses aage de sakein, yaani holder arrows par chal kar i tak pahunche. Har dancer se search karo aur gino. Total time O(n³).

## Code likho

Input padho, `fittingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fittings-that-fit-some-cheapes-run]]

Time complexity O(n³) hai aur extra space O(n²) hai.

Aam galti: har tight jodi gin lena, ya sirf do dancers ke swaps check karna.

**Potentials saare optimal assignments ko ek saath batate hain, aur tight edges ke cycles ek se doosre par le jaate hain.**
