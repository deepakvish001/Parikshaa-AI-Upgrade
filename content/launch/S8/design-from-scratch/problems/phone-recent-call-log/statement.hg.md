Dadi ke basic phone ko sirf aakhri `k` calls yaad rehti hain. Log bhara ho aur nayi call aaye, to **sabse purani** call bahar ho jaati hai.

**Class `CallLog` banao.**

- `CallLog(k)` khaali log banata hai jisme `k` calls ki jagah hai.
- `add(number)` `number` se aayi nayi call save karta hai. Kuch nahi lautata.
- `at(i)` `i`-wi sabse nayi call ka number lautata hai, jahan `i = 1` sabse taaza call hai. Log me `i` se kam calls hon to `-1`.
- `drop()` sabse purani call mitata hai aur uska number lautata hai, ya `-1` agar log khaali hai.

Program operations padhta hai aur `at` aur `drop` ke jawab print karta hai.

C me functions `log_add`, `log_at`, `log_drop` hain.
