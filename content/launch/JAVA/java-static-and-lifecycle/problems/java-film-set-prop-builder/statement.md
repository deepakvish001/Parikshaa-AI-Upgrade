Write the class `Prop` with a static nested class `Builder`. A made prop **never changes**, while the builder is used again and again.

- `new Prop.Builder(String name)` starts with price `10` and no tags.
- `builder.price(int p)` sets the price; `builder.tag(String t)` adds a tag at the end. Both return the builder.
- `builder.build()` makes a new `Prop` with the builder's name, price and tags as they are **now**.
- `prop.withTag(String t)` makes a **new** prop: same name, price and tags, then `t`; the old one stays.
- `prop.card()` returns `id:name:price:tags`, tags joined by `,` in order added; `-` with none.

Every new prop, from `build` or `withTag`, takes the next `id`: `1, 2, 3, ...`. A builder takes no id.
