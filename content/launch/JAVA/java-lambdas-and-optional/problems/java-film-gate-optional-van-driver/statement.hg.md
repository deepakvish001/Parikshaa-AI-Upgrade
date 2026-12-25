Film city ke gate par har aane wale crew member ko uski van ke **driver ka naam** batana hai. Jawab tabhi hai jab **ye sab** sach ho: banda register mein hai, uski latest entry `in` kehti hai (`out` nahi), usme van likhi hai, wo van pata hai, aur van ka driver hai. Warna gate ek **nayi temporary slip** chhapta hai. Slips numbered hain, isliye bina zarurat chhapi slip uske baad ke saare numbers bigaad deti hai.

**Class `Register` likho**, jisme:
- `void sign(Person p)`: entry jodo; usi naam ki nayi entry purani ko badal deti hai;
- `Optional<Person> find(String name)`;
- `String admit(String name, Map<String, Van> vans, Supplier<String> slip)`: driver ka naam, warna jo `slip.get()` de. `slip` **sirf** tab call karo jab driver na ho.

Records likhe hue hain: `Person(String name, boolean in, String van)` aur `Van(String driver)`, jahan `van` aur `driver` `null` ho sakte hain. Baaki program bhi likha hai; ant mein wo batata hai ki kitni slips chhapi.
