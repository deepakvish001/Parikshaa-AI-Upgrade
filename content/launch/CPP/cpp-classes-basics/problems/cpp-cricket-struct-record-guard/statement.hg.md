Boundary par baitha ladka har ball ek parchi par likhta hai. Parchi par koi bhi kuch bhi likh sakta hai. Official score book sirf **valid** parchi leti hai, aur bahar se use koi badal nahi sakta.

**`struct Ball` aur `class ScoreBook` likho.** `struct` mein members public hote hain jab tak tum kuch aur na kaho; `class` mein private hote hain jab tak tum kuch aur na kaho.

`Ball` mein do `int` members is order mein: `runs` aur `wide`. Program ise `Ball b{runs, wide};` se banata hai aur dono fields seedhe padhta aur badalta hai.

`ScoreBook(int limit)` zyada se zyada `limit` legal balls ki book hai. Usme hai:

- `bool record(const Ball& b)`: parchi tab valid hai jab `runs` `0` se `6` ho, `wide` `0` ya `1` ho, aur book mein `limit` se kam legal balls hon. Valid parchi `runs` jodti hai; wide `1` run aur jodti hai aur legal ball nahi hoti. Invalid parchi kuch nahi badalti aur `false` return hota hai.
- `int runs() const`, `int balls() const`: total runs aur legal balls.
- `Ball last() const`: aakhri accept hui parchi ki **copy**, ya koi na ho to `Ball{0, 0}`.

`record` ke baad program parchi par aur `last()` wali copy par scribble karta hai. Book nahi badalni chahiye.
