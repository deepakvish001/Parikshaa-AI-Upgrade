1 April se 31 March tak chalne wale financial year ke har quarter ke bills gino aur jodo.

Ek crane rental company apne bills ki list bhejti hai. Tumhara dashboard January ke bills Q1 mein dikhata hai; uske accountant ke liye wo Q4 hai.

- `Q1`: April se June, `Q2`: July se September, `Q3`: October se December.
- `Q4`: January se March, **agle calendar year ka**.
- Financial year mein pehla saal poora likhte hain aur doosre ke aakhri do digit: jo saal 31 March 2026 ko khatam hota hai wo `2025-26` hai.

**`quarter_bills(bills)` likho.** Har bill ek dict hai: `no`, `date` (`YYYY-MM-DD` mein) aur `paise`. Bills kisi khaas kram mein nahi aate. Credit note ka `paise` zero se kam hota hai, aur wo baaki bills ki tarah hi gina jaata hai.

**Ek list return karo jisme har us quarter ka ek dict ho jisme kam se kam ek bill hai, sabse purana quarter pehle:** `year`, `quarter`, `bills` (kitne) aur `paise` (unka jod).
