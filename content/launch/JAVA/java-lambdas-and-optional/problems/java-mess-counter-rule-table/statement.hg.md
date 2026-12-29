Mess computer ke liye do methods likho.

- `merge(name)` `BiFunction<Integer, Integer, Integer>` lautata hai: `add` `a + b`, `most` bada, `least` chhota, `gap` dono ka fasla (kabhi negative nahi).
- `tokenFor(old, next)` student ka purana token (`null` ho agar nahi) aur `next` naam ka `Supplier<Integer>` leta hai. Purana token ho to wahi, warna `next.get()` se naya.

`next.get()` ki har call machine par naya token print karti hai, to **sirf sach mein zaroorat ho** tab call karo. Student ka token kabhi nahi badalta. Ant mein program printed tokens ki ginti print karta hai.
