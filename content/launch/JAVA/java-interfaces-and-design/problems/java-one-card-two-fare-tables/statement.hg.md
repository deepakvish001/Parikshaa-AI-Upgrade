Dono ke liye ek card `SmartCard implements Metro, Bus` likho. Dono interfaces mein `default` methods `long fare(int km)` aur `String line()` hain.

- `String line()`: dono line names jude, metro pehle: `METRO+BUS`.
- `long fare(int km)`: dono fares mein chhota. Fare poochne par kuch charge nahi.
- `String cheaper(int km)`: chhote fare wali company ka line name; tie mein metro ka.
- `void ride(int km)`: `km` km ki ek ride `fare(km)` par charge karo.
- `long total()`: ab tak saari rides ka paisa.

Fares aur names interfaces ke apne methods se lo. Program pehle `card.line()` print karta hai.
