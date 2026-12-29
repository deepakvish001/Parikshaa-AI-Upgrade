Mess diner ke liye dataclass likho.

**`Diner` ko dataclass ki tarah likho**, in fields ke saath, isi order me:

- `name`, string, hamesha diya jaata hai,
- `plan`, string, na diya jaaye to `"veg"`,
- `orders`, numbers ki list, na di jaaye to **har diner ke liye nayi khaali list**.

Isme method `total()` bhi hai jo `orders` ka jod return karta hai.

Program diners banata hai, kisi list me daam jodta hai, poore record waise print karta hai jaise dataclass karti hai, jaise `Diner(name='anu', plan='veg', orders=[30])`, do records ko `==` se compare karta hai, aur `dataclasses.replace` se record copy karta hai. Ek ki plates doosre ki list me kabhi na dikhein.
