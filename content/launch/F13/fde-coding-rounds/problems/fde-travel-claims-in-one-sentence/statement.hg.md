Rules ki list padhkar tay karo ki travel claim kaun approve karega. **`decide(rules, claim)` likho.**

Ek NGO ki accountant Ms. Hembrom kehti hain: *"2,000 rupaye tak apne aap ho jaata hai, jab tak us insaan ka hafte ka teesra claim na ho. Hawai safar ka sab kuch director ke paas, par medical team ka nahi, wahan main kaafi hoon. Aur bill ke bina kuch bhi nahi."* Rules har kuch mahine me badalte hain, isliye wo **data** hain, aur tumhara program unhe padhta hai.

`claim` field ke naam se value ka dict hai. Har rule ek dict hai:

- `name`, aur `then`: `refuse`, `director`, `manager`, `pass` me se ek;
- `all`: conditions ki list. Har ek sach honi chahiye.
- `unless` (hamesha nahi hota): conditions ki list. Agar inme se **kam se kam ek** sach ho, to rule chup rehta hai.

Rule tab **bolta hai** jab uska `all` sach ho aur `unless` nahi.

**Condition** ek list hai: `[field, test, value]`, ya `[field, "missing"]`. Tests hain `is`, `is not`, `below`, `at most`, `above`, `at least` aur `in` (value ek list hai).

Jo field claim me nahi hai, ya jiski value `null` (Python me `None`) hai, wo missing hai. Missing field ke liye **sirf** `missing` sach hai. Baaki har test sach nahi hai, `is not` bhi.

**Sabse sakht bolne wala rule jeetta hai**, list me kahin bhi ho: `refuse`, phir `director`, phir `manager`, phir `pass`.

`{"answer": …, "because": […]}` **return karo**, jahan `because` me un saare bolne wale rules ke naam hain jinhone yahi answer diya, `rules` ke order me. Koi rule na bole to answer `manager` hai, aur `because` khaali.
