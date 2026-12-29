Wo resumes dhoondho jinme AI reader ne list galat nikaali, jab "wahi list" ka rule har field ka alag hai.

Ek recruitment desk hotels mein logon ko kaam dilata hai. Languages ke kram se fark nahi padta. Cities ke kram se padta hai: pehli wahi hai jahan insaan jaana chahta hai.

**`wrong_lists(kinds, resumes)` likho.** `kinds` har field ka rule deta hai:

- `"set"`: na kram se fark padta hai, na is se ki item kitni baar hai (languages).
- `"bag"`: kram se fark nahi padta, par kitni baar hai us se padta hai (jobs: ek hi hotel ki do jobs do hain).
- `"list"`: wahi items, usi kram mein, utni hi baar (pasand ki cities).

Har resume mein `id`, `key` (desk ko kya mila) aur `read` (reader ko kya mila) hain. Dono dicts hain, field ke naam se uski list tak. Jo field nahi hai, ya `None` hai, wo khaali list hai.

Item ek text hai ya record, jaise `{"at": "Hotel Sagar", "from": 2019}`. Texts ek hain jab saare letters ek hon. Records ek hain jab naam aur values wahi hon, naamon ka kram kuch bhi ho. Number `2019` aur text `"2019"` alag hain.

**Ek dict return karo**, `kinds` ki har field se un resumes ki ids tak jinki list galat hai, `resumes` ke kram mein.
