**`Printer` class likho, jo har floor ke liye ek printer object de**, chahe koi kitni bhi baar maange, aur do floors ko ek printer baantne de.

Ek office tower mein floors `1` se `30` tak hain. Ye chaar methods static hain:

- `Printer.forFloor(floor)` us floor ka printer return karta hai. Pehli baar maangne par banta hai, baad mein har baar wahi object milta hai. Kisi aur number par ye kuch nahi deta (`null`, `None`, `nullptr`) aur kuch nahi banata.
- `Printer.share(floor, other)`: ab se `floor` floor `other` ka printer istemal karta hai; wo abhi nahi hai to ban jaata hai. `true` return hota hai. Ye mana ho jaata hai, `false` return karta hai aur **kuch nahi banata**, jab koi number floor na ho, jab dono barabar hon, ya jab `floor` ke paas pehle se printer ho, apna ya shared.
- `Printer.floors()` un saare floors ki list deta hai jinke paas printer hai, apna ya shared, sabse chhota pehle. List maangne wale ki hai: program use istemal ke baad khaali kar deta hai.
- `Printer.made()` batata hai kitne printer object bane.

Har printer ki papers ki apni line hoti hai:

- `home()` wo floor return karta hai jiske liye printer bana tha.
- `add(paper)` paper ko line ke end mein rakhta hai.
- `printNext()` pehla paper nikaal kar return karta hai, ya `-` jab koi na ho.
- `waiting()` batata hai kitne papers line mein hain.

Python mein naam `for_floor` aur `print_next` hain. C++ mein `forFloor` ek `shared_ptr` return karta hai.
