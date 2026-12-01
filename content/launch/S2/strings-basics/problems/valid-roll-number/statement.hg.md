Narmada Engineering College me har student ka ek **roll number** hota hai, jaise `23CS045`. Ye teen hisson se banta hai:

- pehle **2 characters** **digits** hain: joining ka saal (`23`);
- agle **2 characters** **capital letters** hain: branch (`CS`);
- aakhri **3 characters** **digits** hain: serial number (`045`).

To ek valid roll number me **theek 7 characters** hote hain. Exams ke dauraan students hall app me apna roll number type karte hain, aur bahut si typing galtiyan aa jaati hain: `23cs045`, `23CS45`, `2`, `23CS0451`.

Tumhe `t` type ki hui strings milti hain. **Har string ke liye `VALID` print karo agar wo valid roll number hai, warna `INVALID`.**

Function `isValidRoll(s)` likho. Ye true lautata hai agar `s` saare niyam maanta hai, warna false. Iske aas-paas ka program strings padhta hai aur `VALID` ya `INVALID` print karta hai.

Type ki hui string 7 characters se chhoti ya lambi ho sakti hai, aur usme koi bhi printable character ho sakta hai. Branch me small letters allowed nahi hain.
