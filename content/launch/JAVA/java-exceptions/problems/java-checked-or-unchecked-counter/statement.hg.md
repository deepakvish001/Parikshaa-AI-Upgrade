Ek post office counter par aaye parcels ke bags ka price nikalta hai. Ek parcel ke har `100` gram ke `10` rupaye lagte hain, aur `100` gram ka hissa bhi poora gina jaata hai.

**Do exception classes aur ek method likho.**

- `HeavyParcelException` ek **checked** exception hai. `limit` se bhaari parcel par ye aati hai, message `over by D`, jahan `D = weight - limit`.
- `BadWeightException` ek **unchecked** exception hai. Ye `IllegalArgumentException` ko extend karti hai. `0` ya usse kam weight par ye aati hai, message `bad weight W`.
- `static int bagTotal(int[] weights, int limit)` bag ka total price return karta hai. Parcels left se right dekhe jaate hain. Pehla galat parcel bag ko khatam kar deta hai: uski exception method se bahar jaati hai. Java jo declare karne ko kahe, wo declare karo.

Inke aas paas ka program likha hua hai. Sahi bag ke liye wo `total T` print karta hai. Error ke liye `checked` ya `unchecked`, class ka naam aur message print karta hai.
