Ek recruitment desk bus aur cab companies ko drivers bhejta hai. Ek reader har resume se chhota form bharta hai: `licence`, `accidents`, `night_shift` wagairah. Desk ke maalik Balwinder kehte hain: "78 percent se mujhe kuch pata nahi chalta. Kaunsi field mujhe ab bhi haath se dekhni hai? Aur ye field khaali chhodta hai, ya kuch bana deta hai?"

**`field_report(fields, resumes)` likho.** `fields` mein un fields ke naam hain jinhe score karna hai. Har resume ek dict hai jisme `key` (insaan ko kya mila, ek dict) aur `read` (reader ko kya mila, ek dict, ya `None` jab usne haar maan li) hain.

Field mein **kuch nahi** hai jab wo dict mein hai hi nahi, ya `None` hai, ya khaali text `""` hai. Jab poora `read` `None` ho, to uski har field mein kuch nahi hai. Baaki sab value hai, `0` aur `False` bhi: jis driver ke `0` accidents hain wo achhi khabar hai. Do values tabhi ek hain jab JSON unhe ek hi tarah likhe, isliye `5` aur `"5"` alag hain, aur `1` aur `true` bhi.

Har resume aur `fields` ki har field ke liye in mein se ek gino:

| `key` mein | `read` mein | Ginti |
|---|---|---|
| value | wahi value | `right` |
| value | doosri value | `wrong` |
| value | kuch nahi | `missing` |
| kuch nahi | value | `invented` |
| kuch nahi | kuch nahi | nahi ginte |

Jo fields `fields` mein nahi hain, wo report mein nahi aati.

Ek dict return karo jisme `fields` ho, jo `fields` ke har naam ke liye chaar ginti wala dict deta hai, aur `check_first`, wo naam jiska `wrong`, `missing` aur `invented` milakar sabse zyada hai. Kai naam barabar hon to wo lo jo `fields` mein pehle aata hai. Wo ginti `0` ho to `check_first` `None` hai.
