School ke pehle din har naya bachcha do baar note hota hai: pehle ek person ke roop mein, phir ek class ke student ke roop mein.

Class `Person` likhi hui hai. Uska constructor `Person(const string& name)` print karta hai `Person <name>`, aur `name()` naam wapas deta hai.

**Class `Student` likho, jo `Person` ki public child ho.** `Student s(name, grade)` pehle naam ke saath `Person` wala hissa banaye, aur phir print kare `Student of class <grade>`.

Program har bachche ke liye ek `Student` banata hai, use ek function ko deta hai jo `const Person&` leta hai, aur wo function `Welcome <name>` print karta hai.
