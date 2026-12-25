Ek kirana dukaan apni udhaar ki kitaab mein `n` parchi likhti hai. Parchi mein customer ka naam aur amount hota hai: customer udhaar saamaan le to positive, paisa lautaye to negative.

**`static List<String> ledger(List<Slip> slips)` likho**, jahan `Slip` `record Slip(String name, int amount)` hai. Customer ka balance uske saare amounts ka jod hai. Jis customer ka balance **zero nahi** hai uske liye `name balance` line return karo, naam ke alphabetical order mein. Unke baad ek aakhri line `total T` jodo, jahan `T` saare balances ka jod hai. Balance negative ho sakta hai aur `int` se bada bhi.
