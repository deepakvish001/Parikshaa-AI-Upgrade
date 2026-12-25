Ek dukaandar ek khaata rakhta hai jo zero se shuru hota hai. Har entry paise mein ek number hai (`100` paise ka ek rupaya): paisa aaye to positive, jaaye to negative.

**Function `account_line(change, balance)` likho** jo hisaab ki ek line return kare. `change` ye entry hai aur `balance` uske baad ka total, dono paise mein. Line mein change aur balance **rupaye mein** hain, beech mein ek space:

- dono mein exactly **do decimals**
- dono mein rupaye wale hisse mein har teen digits ke baad comma, jaise `1,234,567.00`
- change **hamesha** sign se shuru hota hai, `+` ya `-`; zero change `+0.00` hai
- balance par sign tabhi jab wo zero se kam ho

Entries padhne aur jodne wala program likha hua hai.
