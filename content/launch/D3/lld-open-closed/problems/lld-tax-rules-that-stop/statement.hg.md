**`PercentTax` aur `FreeBelow` rules likho aur `TaxEngine` dobara likho**, taaki wo tax rules ki kisi bhi list ke saath chale, aur ek rule apne baad walon ko rok sake.

Starter ka `TaxEngine` ek dukaan ke liye chalta hai: 100 rupaye se kam par tax nahi, warna `food` par 5 % aur `gadget` par 18 %. Naye rules jud nahi sakte.

`TaxRule` interface diya hua hai:

- `name()`: rule ka naam.
- `applies(kind, amount)`: is kism aur daam ke saamaan par rule lagta hai ya nahi.
- `tax(kind, amount)`: uska tax rupaye mein, sirf tab poochha jaata hai jab rule lagta ho.
- `stops()`: rule lage to uske baad wale rules chhoote hain ya nahi.

Tumhari classes:

- `PercentTax(name, kind, percent)` `kind` wale saamaan par lagta hai. Tax `amount` ka `percent` % hai, neeche round karke. Ye rokta nahi.
- `FreeBelow(name, limit)` har kism par lagta hai jab `amount` `limit` se kam ho. Tax `0` hai, aur ye rokta hai.
- `TaxEngine()` **bina rules ke** shuru hota hai:
  - `addRule(rule)` rule ko aakhir mein rakhta hai. Is naam ka rule pehle se ho to false deta hai aur kuch nahi badalta, warna true.
  - `addRuleBefore(rule, name)` rule ko `name` naam wale rule ke theek pehle rakhta hai. Naye rule ka apna naam liya hua ho ya `name` naam ka koi rule na ho, to false deta hai aur kuch nahi badalta.
  - `taxOn(kind, amount)` rules par order mein chalta hai aur lagne wale rules ke tax ka jod deta hai, **pehle aise rule tak jo lagta bhi hai aur rokta bhi hai, use milakar**.
  - `trail(kind, amount)` inhi rules ke naamon ki list deta hai.

Jo rule lagta nahi, wo kabhi kuch nahi rokta. Ek call mein kisi rule se `applies` zyada se zyada ek baar poochha jaata hai, aur rukne ke baad wale rule se bilkul nahi: program ke paas apni class `Cess` ke rules hain jo ye ginte hain.

Python mein methods ke naam `add_rule`, `add_rule_before` aur `tax_on` hain.
