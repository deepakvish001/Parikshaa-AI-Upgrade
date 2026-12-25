Ek sheher metro aur bus dono ke liye ek hi card bechta hai. Dono companies ki fare tables pehle se likhi hain, interfaces `Metro` aur `Bus` ke `default` methods mein: `long fare(int km)` aur `String line()`.

**Class `SmartCard implements Metro, Bus` likho.** Isme chahiye:

- `String line()`: dono line names jude hue, metro pehle: `METRO+BUS`.
- `long fare(int km)`: dono companies ke fare mein se chhota. Sirf fare poochne par kuch charge nahi hota.
- `String cheaper(int km)`: jis company ka fare chhota hai uska line name; tie par metro ka.
- `void ride(int km)`: `km` km ki ek ride `fare(km)` par charge karo.
- `long total()`: ab tak ki saari rides mein charge hua paisa.

Fare aur naam interfaces ke apne methods se lo. Class ke aas paas ka program input padhta aur print karta hai; sabse pehle wo `card.line()` print karta hai.
