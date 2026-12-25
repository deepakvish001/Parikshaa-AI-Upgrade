Post office counter par aane wale har parcel ka ek record rakhta hai. Ek baar likha record kabhi nahi badalna chahiye.

**`Parcel` ko ek data class ki tarah likho**, jo `Parcel(day, weight, code, note)` se banti hai.

- Records pehle `day`, phir `weight`, phir `code` se compare hote hain: `<`, sorting aur `min` chalne chahiye.
- Same `day`, `weight` aur `code` wale do records **barabar** hain, chahe note kuch bhi ho. Note kisi comparison mein hissa nahi leta.
- Bane hue record ka field set karne par error aana chahiye.
- Records `set` ke andar chalne chahiye.

Class ke aas paas ka program likha hua hai. Wo badli hui copy banane ke liye `dataclasses.replace` bhi use karta hai.
