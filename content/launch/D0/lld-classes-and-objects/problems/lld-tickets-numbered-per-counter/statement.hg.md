**`Ticket` aur `BookingCounter` classes likho**, ek bus stand ke liye jahan kai windows ek saath ticket bechti hain.

`BookingCounter`:

- `BookingCounter(code)`: `code` akshar wali nayi window. Usne abhi kuch nahi becha.
- `issue(passenger)`: ek ticket bechta hai aur naya `Ticket` return karta hai.
- `cancel(ticket)`: `true` return karta hai jab wo ticket **isi counter** ne issue kiya ho aur pehle cancel na hua ho. Warna `false` return karta hai aur kuch nahi badalta.
- `issued()`: is counter ne kitne ticket issue kiye, cancel hue bhi.
- `active()`: unme se kitne cancel nahi hue.

`Ticket`:

- `passenger()`: jo naam `issue` ko diya gaya tha.
- `label()`: `code-serial`, jaise `a-3`. Ek counter ke serial `1`, `2`, `3` aise chalte hain. **Har counter apni ginti khud karta hai**, do counters ka `code` ek ho tab bhi.
- `number()`: saare counters ke saare tickets mein is ticket ki jagah, `1` se, issue hone ke kram mein.
- `Ticket.madeSoFar()`: class par call hota hai, object par nahi. Saare counters ne milakar kitne ticket banaye, cancel hue bhi.

Cancel hua ticket apna label aur number rakhta hai, aur baad ka koi ticket unhe dobara nahi paata. Ek `code` wale do counters, dono ke paas `a-1` ho sakta hai; ye do alag tickets hain.

Program `Ticket` ka constructor kabhi call nahi karta, isliye uski shakal tum tay karo.

Python mein method `Ticket.made_so_far()` hai.
