Do exception classes aur ek method likho jo parcels ke bag ka daam nikaale. Ek parcel ka har `100` grams par `10` rupees, `100` grams ka hissa bhi poora ginta hai.

- `HeavyParcelException` **checked** exception: parcel `limit` se bhaari ho, message `over by D`, `D = weight - limit`.
- `BadWeightException` **unchecked** exception, `IllegalArgumentException` extend karta hai: weight `0` ya kam ho, message `bad weight W`.
- `static int bagTotal(int[] weights, int limit)`: bag ka kul daam. Parcels left se right dekho; pehla galat parcel bag khatam karta hai aur uski exception method se bahar jaati hai. Java jo declare karwaye wo karo.

Program `total T` print karta hai, ya error par `checked` ya `unchecked`, class name aur message.
