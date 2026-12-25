Train chalne se pehle har coach check hota hai. Checks kisi bhi order mein khatam hote hain.

**Function `allOrAt(items)` likho.** `items` ek array hai; har entry ya to number hai ya promise. Ek promise return karo jo:

- saari values ke array ke saath fulfil ho, **`items` ke order mein**, jab har entry fulfil ho chuki ho. Number pehle se hi khud ki value ke saath fulfilled gina jaata hai.
- object `{ at, reason }` ke saath reject ho jaise hi koi ek entry reject ho. `at` us entry ki position hai (`0` se) aur `reason` uski rejection value.
- `[]` ke saath fulfil ho jab `items` khali ho.

Agar function call hone ke waqt kai entries pehle hi reject ho chuki hain, to sabse chhoti position wali batao. Baad ke results kuch nahi badalte.

`Promise.all`, `allSettled`, `race` ya `any` use mat karo: program tumhe call karne se pehle inhe hata deta hai.
