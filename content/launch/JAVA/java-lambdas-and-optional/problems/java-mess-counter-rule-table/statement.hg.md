Mess ka computer do kaam karta hai. Wo do numbers ko naam wale rule se jodta hai, aur har student ko ek token deta hai jo kabhi nahi badalta.

**Do methods likho.**

- `merge(name)` ek `BiFunction<Integer, Integer, Integer>` return karta hai: `add` se `a + b`, `most` se bada wala, `least` se chhota wala, aur `gap` se dono ke beech ki doori (kabhi negative nahi).
- `tokenFor(old, next)` ko student ka purana token (na ho to `null`) aur `next` naam ka `Supplier<Integer>` milta hai. Purana token ho to wahi return karo, warna `next.get()` se naya.

`next.get()` ki har call machine par naya token chhaapti hai, isliye use **tabhi call karo jab sach mein naya token chahiye**. Baaki program likha hua hai. Ant mein wo batata hai ki kitne tokens chhape.
