**Ek class `Router` likho jo tay kare ki saari ration shops ki billing machines ko kaunsa region serve kare: `home` ya `second`.**

Move karne par har shop ko naya login karna padta hai. Isliye traffic ko bimaar region chhodna chahiye, par idhar udhar koodna nahi chahiye.

Program ek `Router(slow, bad_for, good_for, hold)` banata hai. Phir checks ke har round par `route(now, home, second)` call karta hai. `now` seconds me hai aur har call ke saath badhta hai. `home` aur `second` dono checks ke nateeje hain: region ne kitne milliseconds liye, ya `None` agar usne jawab nahi diya. `"home"` ya `"second"` lautao, yaani wo region jo ab se serve karega.

**Checks.** Check **bad** hai agar wo `None` hai ya `slow` se zyada hai; warna wo **good** hai.

**Runs.** Region ke aakhri good check ke baad jo pehla bad check aaya, wo lo (koi good aaya hi na ho, to uska sabse pehla check). Region utni der se bad hai: `now` minus us check ka samay. Jis round me wo bad hota hai, us round me ye 0 seconds hai. Agar is round ka check good hai, to wo bad hai hi nahi. Wo kitni der se good hai, ye bhi isi tarah gina jaata hai. Move hone se ye ginti nahi badalti.

Traffic `home` par shuru hota hai. Har round me pehle dono checks lo, phir zyada se zyada ek baar move karo:

- **Escape:** serve karta region `bad_for` ya zyada seconds se bad hai, aur doosre region ka is round ka check good hai. Doosre region par jaao. Yahan `hold` nahi dekha jaata.
- **Return:** `second` serve kar raha hai, `home` `good_for` ya zyada seconds se good hai, aur aakhri move ko `hold` ya zyada seconds beet chuke hain. `home` par jaao.
- Warna **wahin raho**. Isliye jab is round me dono regions bad hain, traffic wahin rehta hai, chahe ye kitni bhi der chale.

**Java, C++ aur JavaScript me.**

- `bad_for` ka naam `badFor` hai aur `good_for` ka `goodFor`.
- Jawab na aana Java me `null` hai, jahan `home` aur `second` `Integer` hain, aur JavaScript me bhi. C++ me ye `optional<int>` hain, aur jawab na aana `nullopt` hai.
