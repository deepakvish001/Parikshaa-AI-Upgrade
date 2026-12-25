Hospital ka desk jo pata ho usi se patient file kholta hai: sirf naam, naam aur age, ya naam, age aur ward teeno.

**Class `Patient` likho**, teen constructors ke saath. Chhota constructor ek value bhar kar `this(...)` se aage bhejta hai:

- `Patient(String name, int age, String ward)`: values store karta hai. `0` se kam ya `120` se zyada age `0` store hoti hai. Phir `full` print karta hai.
- `Patient(String name, int age)`: teen value wale ko ward `general` ke saath call karta hai, phir `two` print karta hai.
- `Patient(String name)`: do value wale ko age `-1` ke saath call karta hai, phir `one` print karta hai.

`public String toString()` bhi likho, jo `name age ward` single space ke saath return kare.

`main` likha hua hai. Wo har line se ek patient banata hai aur phir use print karta hai, to constructors ki lines pehle aati hain.
