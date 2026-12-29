Film city gate ke liye class `Register` likho, jo aane wale ko uski van ke driver ka naam bataye. Jawab tabhi hai jab **sab** sach ho: person register mein hai, latest entry `in` kehti hai (`out` nahi), usme van ka naam hai, van pata hai, aur uska driver hai. Warna gate **naya temporary slip** print karta hai. Slips numbered hain, to bewajah print karna aage ke saare number bigaad deta hai.

- `void sign(Person p)`: entry jodo; usi naam ki nayi entry purani ko badalti hai.
- `Optional<Person> find(String name)`.
- `String admit(String name, Map<String, Van> vans, Supplier<String> slip)`: driver ka naam, warna `slip.get()` ka jawab. `slip` **sirf** driver na hone par call karo.

Likhe hue: records `Person(String name, boolean in, String van)` aur `Van(String driver)`, jahan `van` aur `driver` `null` ho sakte hain, aur baaki; ant mein slips ki ginti print hoti hai.
