Har field ke liye gino ki AI reader kitni baar sahi tha, galat tha, use kuch nahi mila, ya usne kuch bana diya.

Reader ek recruitment desk ke liye drivers ke resumes se form bharta hai. Desk poochhta hai ki kaunsi field ab bhi haath se dekhni hai.

**`field_report(fields, resumes)` likho.**

- `fields`: jin naamon ko score karna hai. Baaki fields chhod do.
- `resumes`: dicts jinme `key` (insaan ko kya mila, ek dict) aur `read` (reader ko kya mila, ek dict, ya `None` jab usne haar maan li) hain.

Field mein **kuch nahi** hai jab wo dict mein nahi hai, `None` hai ya `""` hai. Poora `read` `None` ho to uski har field mein kuch nahi hai. Baaki sab value hai, `0` aur `False` bhi.

Do values tabhi ek hain jab JSON unhe ek hi tarah likhe: `5` aur `"5"` alag hain, aur `1` aur `true` bhi.

| `key` mein | `read` mein | Ginti |
|---|---|---|
| value | wahi value | `right` |
| value | doosri value | `wrong` |
| value | kuch nahi | `missing` |
| kuch nahi | value | `invented` |
| kuch nahi | kuch nahi | nahi ginte |

**Ek dict return karo** jisme ho:

- `fields`: `fields` ke har naam ke liye chaar ginti wala dict.
- `check_first`: jiska `wrong`, `missing` aur `invented` milakar sabse zyada ho; barabar hon to `fields` mein pehla. Wo ginti `0` ho to `None`.
