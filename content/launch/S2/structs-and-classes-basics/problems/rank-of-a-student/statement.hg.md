Green Valley School me result ka din hai. Class 10A ka register har student ko ek **roll number**, ek **naam** aur 100 me se **marks** ki tarah likhta hai. Subah bhar parents office ki khidki par aate hain aur ek baar me ek roll number poochhte hain: "Mere bachche ki rank kya hai?"

Tumhe `n` students milte hain, phir `q` queries. Har student ek record hai jisme teen fields hain: roll number, naam aur marks.

**Har query ke liye student ka naam aur rank print karo, ya `NOT FOUND` agar kisi student ka wo roll number nahi hai.**

- Ek student ki **rank** = `1` + un students ki ginti jinke marks **strictly zyada** hain.
- **Barabar** marks wale students ki rank same hoti hai. Marks `90, 75, 75, 60` ki ranks `1, 2, 2, 4` hain.
- Register marks ya roll number ke hisaab se sorted **nahi** hai.
- Koi query aisa roll number pooch sakti hai jo register me nahi: tab `NOT FOUND` print karo. Ek hi roll number ek se zyada baar poocha ja sakta hai.

Har student ko ek record ki tarah rakho: C++ me `struct Student`, Java me `static class Student`. Phir do functions likho:

- `findRoll(cls, roll)` us roll number wale student ka **index** lautata hai, ya `-1` agar aisa koi nahi.
- `rankOf(cls, idx)` index `idx` wale student ki rank lautata hai.

Starter code input padh leta hai, har query ke liye dono functions bulata hai, aur jawab print karta hai. `n` aur `q` 2000 tak hain, isliye har query par poori list scan karna kaafi tez hai.
