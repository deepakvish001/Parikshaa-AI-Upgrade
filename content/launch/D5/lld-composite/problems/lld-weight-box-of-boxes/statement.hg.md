**`Item` aur `Box` classes likho**, taaki dabba apna wazan bata sake, chahe usme kuch bhi pack ho: cheezein, doosre dabbe, ya kuch aisa jo tumne kabhi dekha nahi.

`Packable` interface diya hua hai. Usme ek method hai, `weight()`: abhi iska wazan kitne gram hai.

- `Item(grams)`: ek cheez. Iska wazan hamesha `grams` hai.
- `Box(grams)`: ek khaali dabba jiska khud ka wazan `grams` hai. Ye bhi ek `Packable` hai, aur iske do methods hain:
  - `put(thing)` kisi bhi `Packable` ko is dabbe mein pack karta hai. Kuch return nahi karta.
  - `weight()` dabbe ka apna aur uske andar ki har cheez ka wazan deta hai, kitni bhi gehrai par.

Doosre dabbe mein jaane ke baad bhi ek dabbe mein aur cheezein aa sakti hain. **`weight()` hamesha usi waqt ka wazan batata hai jab wo call hota hai.** Khaali dabbe ka wazan sirf uska apna `grams` hai.

Program ek cheez ko kabhi do dabbon mein nahi daalta, aur kisi dabbe ko khud mein ya apne andar wale dabbe mein nahi daalta.

Program ke paas apna ek `Packable` hai, `Bottle`. Paani daalne par uska wazan badhta hai, tab bhi jab bottle pack ho chuki ho. Isliye `Box` ye na pooche ki cheez kis class ki hai.
