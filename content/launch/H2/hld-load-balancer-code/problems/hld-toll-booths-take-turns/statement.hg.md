**Ek class `Booths` likho jo toll plaza par har car ko agle khule booth par bheje, baari baari se, jab booth khulte aur band hote rehte hain.**

Khule booth ek **row** me khade hain, aur **baari** hamesha row ke kisi ek booth par hoti hai. Program ek `Booths()` banata hai, khaali row ke saath, aur teen methods call karta hai.

- `open(name)`: booth **row ke end** me lagta hai. Baari nahi hilti. Row khaali thi, to baari isi booth par aati hai.
- `close(name)`: booth row se nikal jaata hai. Baari usi par thi, to wo uske baad wale booth par jaati hai, ya row ke pehle booth par agar ye aakhri tha. Baari kisi aur booth par thi, to wahin rehti hai.
- `send()`: ek car aayi. Jis booth par baari hai uska naam lautao. Phir baari turant row ke agle booth par jaati hai; aakhri booth ke baad pehla aata hai.

Koi booth khula na ho to `send()` `None` lautata hai aur kuch nahi badalta.

Jo booth pehle se khula hai use kholne se kuch nahi badalta, aur jo khula nahi hai use band karne se bhi nahi. Band hua booth phir khul sakta hai: tab wo naye booth ki tarah row ke end me lagta hai.

**Java, C++ aur JavaScript me.**

- Java aur JavaScript: koi booth khula na ho to `send` `null` lautata hai.
- C++: `send` ek `optional<string>` lautata hai, koi booth khula na ho to `nullopt`.
