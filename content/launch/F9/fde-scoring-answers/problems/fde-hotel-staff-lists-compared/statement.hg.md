Ek recruitment desk hotels mein logon ko kaam dilata hai. Reader har resume se lists nikaalta hai, aur desk par Lobsang unhe apni lists se milata hai. "Usne Hindi, Nepali likha. Reader ne Nepali, Hindi likha. Ye galti nahi hai! Par cities mein ye galti hai: pehli city wahi hai jahan insaan jaana chahta hai."

**`wrong_lists(kinds, resumes)` likho.** `kinds` har field ke liye batata hai ki uski lists kaise milani hain:

- `"set"`: kram se fark nahi padta, aur is se bhi nahi ki item kitni baar hai (languages).
- `"bag"`: kram se fark nahi padta, par kitni baar hai us se padta hai (jobs: jis cook ne ek hi hotel mein do baar kaam kiya, uski do jobs hain).
- `"list"`: wahi items, usi kram mein, utni hi baar (pasand ki cities).

Har resume ek dict hai jisme `id`, `key` (Lobsang ko kya mila) aur `read` (reader ko kya mila) hain. Dono dicts hain, field ke naam se uski list tak. Jo field nahi hai, ya `None` hai, wo khaali list hai.

Item ek text hai ya chhota record, jaise `{"at": "Hotel Sagar", "from": 2019}`. Do texts ek hain jab unke saare letters ek hon. Do records ek hain jab un mein wahi naam wahi values ke saath hon; naam kis kram mein likhe hain us se fark nahi padta. Number `2019` aur text `"2019"` alag values hain.

Ek dict return karo jo `kinds` ki har field ke liye un resumes ki ids de jinki list galat hai, `resumes` ke kram mein.
