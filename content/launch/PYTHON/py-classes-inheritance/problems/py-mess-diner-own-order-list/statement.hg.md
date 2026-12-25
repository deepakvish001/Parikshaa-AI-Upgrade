Mess har diner ka record rakhta hai: naam, meal plan aur khayi hui plates ke daam.

**`Diner` ko dataclass ki tarah likho**, in fields ke saath, isi order mein:

- `name`, string, hamesha diya jaata hai,
- `plan`, string, na diya jaaye to `"veg"`,
- `orders`, numbers ki list, na di jaaye to **har diner ke liye nayi khaali list**.

Isme method `total()` bhi hai jo `orders` ka jod lautata hai.

Program diners banata hai, kisi list mein daam jodta hai, poore record waise print karta hai jaise dataclass karti hai, jaise `Diner(name='anu', plan='veg', orders=[30])`, do records ko `==` se compare karta hai, aur `dataclasses.replace` se record copy karta hai. Ek diner ki plates kabhi doosre ki list mein nahi dikhni chahiye.
