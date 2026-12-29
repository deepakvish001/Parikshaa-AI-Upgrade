Dukaan ke hisaab ki ek line format karo. Amounts paise me hain (`100` paise ka ek rupaya): paisa aaye to positive, jaaye to negative.

**Function `account_line(change, balance)` likho.** `change` ye entry hai aur `balance` uske baad ka total, dono paise me. Change aur balance **rupaye me return karo**, beech me ek space:

- dono me theek **do decimals**
- dono me rupaye wale hisse me har teen digits ke baad comma, jaise `1,234,567.00`
- change **hamesha** sign se shuru hota hai, `+` ya `-`; zero change `+0.00` hai
- balance par sign tabhi jab wo zero se kam ho

Entries padhne aur jodne wala program likha hua hai.
