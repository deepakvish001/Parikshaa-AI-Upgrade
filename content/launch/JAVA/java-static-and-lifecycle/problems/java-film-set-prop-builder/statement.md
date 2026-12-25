The art team of a film writes a card for every prop. Once a prop is made, its card **never changes**. But the helper that collects the details, the builder, is used again and again.

**Write the class `Prop` with a static nested class `Builder`.**

- `new Prop.Builder(String name)` starts with price `10` and no tags.
- `builder.price(int p)` sets the price. `builder.tag(String t)` adds a tag at the end. Both return the builder itself.
- `builder.build()` makes a new `Prop` with the builder's name, price and tags as they are **now**.
- `prop.withTag(String t)` makes a **new** prop: same name and price, the same tags and then `t`. The old prop stays as it was.
- `prop.card()` returns `id:name:price:tags`. Tags are joined by `,` in the order added; with no tags write `-`.

Every new prop, from `build` or from `withTag`, takes the next `id`: `1, 2, 3, ...`. A builder takes no id. The program that reads the input and prints is written for you.
