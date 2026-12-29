Practice net slots ke liye class `SlotBook` likho, jahan **slot pehle book karne wale ke paas rahta hai** jab tak cancel na ho.

- `String book(int slot, String name)`: slot khaali ho to `name` ke liye book karo, aur call ke baad slot wale ka naam do.
- `String who(int slot)`: holder, ya `free`.
- `boolean cancel(int slot)`: slot khaali karo; kisi ke paas tha to `true`, warna `false`.
- `int taken()`: abhi kitne slots liye hue.

Program do grounds ke liye har ground ki ek book banata hai.
