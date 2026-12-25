## Samasya

**Ek checked aur ek unchecked exception kaise likhte hain, aur dono ko method se bahar kaise jaane dete hain?**

```text
Input        Output
3 500        total 40
2 100 250    checked HeavyParcelException: over by 120
2 300 620    unchecked BadWeightException: bad weight 0
3 50 0 900
```

Pehla bag sahi hai: 10 + 30 rupaye. Doosre mein 500 g limit ke saamne 620 g ka parcel hai. Teesre mein bhaari parcel se pehle weight 0 hai, isliye sirf wahi report hota hai.

## Samasya samjho

- Pehla galat parcel line tay karta hai; bag ka baaki hissa nahi dekha jaata.
- Program tumhari class dekh kar `checked` ya `unchecked` print karta hai.

> **Note:** theek `limit` gram ka parcel sahi hai.

## Hal tak pahuncho

### Example 1: ek bhaari parcel

Limit 200 lo aur bag 150, 230, 0. 150 g ke 20 rupaye. 230 g limit se upar hai, to `bagTotal` `over by 30` ke saath throw karta hai. Loop wahin ruk jaata hai, aur weight 0 kabhi check nahi hota. Caller exception catch karke print karta hai.

**Kyun ye example?** isse dikhta hai ki throw poora method khatam karta hai, loop ka ek chakkar nahi.

### Brute force

Har error ke liye `-1` jaisa khaas number return karo. Phir caller ko har number ka matlab yaad rakhna padta hai aur message kho jaata hai. Exception naam aur message khud saath le jaati hai.

### Optimal

Class ka khandaan uska prakar tay karta hai. `extends Exception` se `HeavyParcelException` checked banti hai, isliye compiler `bagTotal` par `throws HeavyParcelException` ya andar `catch` maangta hai. `BadWeightException`, `IllegalArgumentException` ko extend karti hai jo `RuntimeException` hai, isliye kuch declare nahi karna. Run time par dono ek hi tarah caller tak jaati hain; farak sirf compiler ki maang ka hai.

## Code likho

Input padho, `bagTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total parcels) hai aur extra space O(1) hai.

Aam galti: kam likhne ke liye har exception ko `RuntimeException` bana dena.

**Checked matlab compiler kisi se ise sambhalwa kar hi maanega.**
