Class `Patient` teen constructors ke saath likho; chhota wala ek value bhar kar `this(...)` se aage deta hai.

- `Patient(String name, int age, String ward)`: values rakho. `0` se kam ya `120` se zyada age `0` rakhi jaati hai. Phir `full` print karo.
- `Patient(String name, int age)`: ward `general` ke saath teen wale ko call karo, phir `two` print karo.
- `Patient(String name)`: age `-1` ke saath do wale ko call karo, phir `one` print karo.

`public String toString()` bhi likho, jo `name age ward` single spaces ke saath de.

`main` likha hua hai. Wo har line ka patient bana kar print karta hai, to constructors ki lines pehle aati hain.
