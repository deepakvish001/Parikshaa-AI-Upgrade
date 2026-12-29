Class `Prop` likho, static nested class `Builder` ke saath. Bana hua prop **kabhi nahi badalta**, jabki builder baar-baar use hota hai.

- `new Prop.Builder(String name)` price `10` aur bina tags se shuru.
- `builder.price(int p)` price set karta hai; `builder.tag(String t)` tag ant mein jodta hai. Dono builder lautaate hain.
- `builder.build()` builder ke **abhi ke** name, price aur tags wala naya `Prop` banata hai.
- `prop.withTag(String t)` **naya** prop: wahi name, price, tags, phir `t`; purana waisa hi.
- `prop.card()` `id:name:price:tags` deta hai, tags add order mein `,` se jude; na hon to `-`.

`build` ya `withTag` se bana har naya prop agla `id` leta hai: `1, 2, 3, ...`. Builder id nahi leta.
