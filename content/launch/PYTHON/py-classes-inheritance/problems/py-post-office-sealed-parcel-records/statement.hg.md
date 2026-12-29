Aisi parcel record class likho jo compare ho sake, set me ja sake, aur banne ke baad kabhi na badle.

**`Parcel` ko data class ki tarah likho**, jo `Parcel(day, weight, code, note)` se banti hai.

- Records pehle `day`, phir `weight`, phir `code` se compare hote hain: `<`, sorting aur `min` chalne chahiye.
- Same `day`, `weight` aur `code` wale do records **barabar** hain, chahe note kuch bhi ho. Note kisi comparison me hissa nahi leta.
- Bane hue record ka field set karne par error aana chahiye.
- Records `set` ke andar chalne chahiye.

Class ke aas paas ka program badli hui copy banane ke liye `dataclasses.replace` bhi use karta hai.
