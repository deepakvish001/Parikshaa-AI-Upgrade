## Samasya

**Patients ko lines ke beech kaise le jaayein jab record copy nahi ho sakta aur uska iterator chalta rehna chahiye?**

```text
Input   Output
2 7     3 3 2
1 1     1
1 1     0 -1 -1
1 2     0 0
2 1 2   3 51616
5 2
6 1
5 1
```

Ward 1 mein 1 aur 2 hain, ward 2 mein 3. Poori line le jaane se 1 aur 2, 3 ke peeche aa jaate hain. Patient 1 ka bachaya iterator ab bhi chalta hai, to visit gini jaati hai, aur ward 1 khali batata hai.

## Samasya samjho

- Patient ek hi baar admit hota hai aur dobara kabhi nahi banta.
- Har move batata hai ki doosri line ke kis end par jaana hai.
- Ant ka check number order par depend karta hai.

> **Note:** line ko usi par le jaana `splice` se pehle rokna hai.

## Hal tak pahuncho

### Example 1: aakhri do nikalte hain

Line 4, 5, 6 aur ek khali line lo. Aakhri 2 le jaane ke liye end se do baar peeche, 5 tak jao. 5 se end tak ki range splice hoti hai: pehli line 4, doosri 5, 6. Kuch copy nahi hua, sirf links badle.

**Kyun ye example?** isse dikhta hai ki le jaaye gaye patients apna order rakhte hain.

### Brute force

Line khali hone tak ek ek patient le jao. Jawab sahi aata hai, par har patient par ek step lagta hai. Pachaas hazaar ki line pachaas hazaar baar aage peeche jaaye to arbon steps hote hain.

### Optimal

`list` nodes ki chain hai, aur `splice` kuch hi links badalta hai. `to.splice(to.end(), from)` poori line constant time mein le jaata hai. Ek aur argument ke saath wo ek node le jaata hai, aur do iterators ke saath ek range. Koi element banta ya mitta nahi, to desk ke iterators valid rehte hain. Aakhri `k` ke liye `from.end()` se zyaada se zyaada `k` step peeche jao aur `begin()` par ruk jao. `&from == &to` ho to pehle hi return karo: list ko poora usi mein splice karna allowed nahi.

## Code likho

Input padho, `moveAll` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k + n) hai aur extra space O(n + w) hai.

Aam galti: ek list se patient erase karke doosri mein naya jodna. Yahan ye compile nahi hota, aur kahin aur ye chupchap har bachaya iterator tod deta hai.

**List mein value nahi, node hilao.**
