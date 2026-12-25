Ek cricket club apne practice nets slot number se book karta hai. Do grounds hain, aur har ground ki apni booking book hai. **Jo player slot pehle book kare, slot usi ka rehta hai** jab tak wo slot cancel na ho.

**Class `SlotBook` likho**, chaar methods ke saath:

- `String book(int slot, String name)` slot khali ho to `name` ke liye book karta hai, aur call ke baad slot jiske paas hai uska naam return karta hai.
- `String who(int slot)` slot wale ka naam deta hai, ya `free` agar kisi ke paas nahi hai.
- `boolean cancel(int slot)` slot khali karta hai. Kisi ke paas tha to `true`, warna `false`.
- `int taken()` batata hai ki abhi kitne slots liye hue hain.

Class ke aas paas ka program likha hua hai: wo har ground ke liye ek book banata hai aur jawab print karta hai.
