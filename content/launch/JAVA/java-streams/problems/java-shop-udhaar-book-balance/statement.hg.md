`record Slip(String name, int amount)` ke saath `static List<String> ledger(List<Slip> slips)` likho. Udhaar book mein `n` parchiyan hain: positive amount udhaar liya saamaan, negative lautaya paisa.

Customer ka balance uske amounts ka sum hai. **Zero na hone** wale har customer ki line `name balance` alphabetical order mein do, phir aakhri line `total T`, saare balances ka sum.

Balance negative ho sakta hai aur `int` se bada bhi.
