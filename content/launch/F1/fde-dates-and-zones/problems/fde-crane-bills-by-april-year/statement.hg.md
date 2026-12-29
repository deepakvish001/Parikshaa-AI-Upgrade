Ek company India, Dubai aur Singapore mein crane kiraye par deti hai. Head office Pune mein hai, isliye uska financial year 1 April se 31 March tak chalta hai. Accountant bills ki list bhejta hai aur kehta hai: "Tumhara dashboard January ke bills Q1 mein dikhata hai. Hamare liye wo Q4 hai."

Is office mein quarter ye hain:

- `Q1`: April se June, `Q2`: July se September, `Q3`: October se December;
- `Q4`: January se March, **agle calendar year ka**.

Financial year mein pehla saal poora likhte hain aur doosre saal ke aakhri do digit: jo saal 31 March 2026 ko khatam hota hai wo `2025-26` hai.

**`quarter_bills(bills)` likho.** Har bill ek dict hai: `no`, `date` (`YYYY-MM-DD` mein) aur `paise`. Credit note bhi bill hai jiska `paise` zero se kam hota hai, aur wo baaki bills ki tarah hi gina jaata hai.

Jis quarter mein kam se kam ek bill ho, uske liye ek dict return karo, **sabse purana quarter pehle**: `year`, `quarter`, `bills` (kitne) aur `paise` (unka jod). Bills kisi khaas kram mein nahi aate.
