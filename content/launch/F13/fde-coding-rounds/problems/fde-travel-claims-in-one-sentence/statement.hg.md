Ranchi ki ek NGO apne field workers ka travel ka kharcha deti hai. Accountant Ms. Hembrom apne rules ek hi saans mein bolti hain: *"2,000 rupaye tak apne aap ho jaata hai, jab tak us insaan ka hafte ka teesra claim na ho. Hawai safar ka sab kuch director ke paas, par medical team ka nahi, wahan main kaafi hoon. Aur bill ke bina kuch bhi nahi."* Rules har kuch mahine mein badalte hain, isliye wo **data** hone chahiye, aur tumhara program unhe padhne wala engine.

**`decide(rules, claim)` likho.** `claim` field ke naam se value ka dict hai. Har rule ek dict hai:

- `name`, aur `then`: `refuse`, `director`, `manager`, `pass` mein se ek;
- `all`: conditions ki list. Har ek sach honi chahiye.
- `unless` (hamesha nahi hota): conditions ki list. Agar inme se **kam se kam ek** sach ho, to rule chup rehta hai.

Rule tab **bolta hai** jab uska `all` sach ho aur `unless` nahi. Condition ek list hai `[field, test, value]`, aur test inme se ek hai: `is`, `is not`, `below`, `at most`, `above`, `at least`, `in` (value ek list hai), ya `[field, "missing"]`.

Jo field claim mein nahi hai, ya jiski value `null` (Python mein `None`) hai, wo missing hai. Missing field ke liye **sirf** `missing` sach hai. Baaki har test sach nahi hai, `is not` bhi: jo kisi ne bhara hi nahi, uspar hum faisla nahi karte.

**Sabse sakht bolne wala rule jeetta hai**, list mein kahin bhi ho: `refuse`, phir `director`, phir `manager`, phir `pass`. `{"answer": …, "because": […]}` return karo, jahan `because` mein un saare bolne wale rules ke naam hain jinhone yahi answer diya, `rules` ke order mein. Agar koi rule nahi bolta, to kisi insaan ko dekhna hoga: answer `manager` hai, aur `because` khaali.
