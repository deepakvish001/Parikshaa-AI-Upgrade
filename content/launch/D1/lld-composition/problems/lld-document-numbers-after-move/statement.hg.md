**`Document` class likho**, jiske sections aur paragraphs par number hamesha sahi hota hai, move ke baad bhi.

Document mein sections hote hain. Section mein paragraphs hote hain aur unke baad uske apne sections. Andar ke parts kaise banane hain ye tum tay karo.

**Number.** Sabse upar ke sections `1`, `2`, `3`, … hain. `2` ke andar ke sections `2.1`, `2.2`, … hain. Paragraphs sections se alag gine jaate hain: jo seedhe `2.1` mein hain wo `2.1p1`, `2.1p2`, … hain.

Document ke kisi do parts ka naam ek nahi hota. `under` ek section ka naam hai, ya `-` jo document ke sabse upar ke liye hai. Mana kiya call false return karta hai aur kuch nahi badalta.

- `addSection(name, under)`: naya section, wahan ke sections mein aakhri. False jab naam use mein hai ya `under` naam ka section nahi hai.
- `addParagraph(name, under)`: paragraph ke liye wahi, wahan ke paragraphs mein aakhri. `under` agar `-` ho tab bhi false.
- `move(name, under, place)`: part ko uske andar ki har cheez ke saath nikaalta hai aur aise rakhta hai ki wo wahan apni tarah ke parts mein number `place` (1 se) ho. False jab naam ya `under` section pata nahi, jab paragraph ko `-` par jaana ho, jab `under` wahi section hai jo move ho raha hai ya uske andar hai, ya jab `place` `1` se `n + 1` mein nahi hai. Yahan `n` wahan ke usi tarah ke baaki parts ki ginti hai, **move hone wale part ke bina**.
- `remove(name)`: part ko uske andar ki har cheez ke saath nikaalta hai. Wo saare naam phir khaali hain. Naam pata na ho to false.
- `numberOf(name)`: number text mein, ya khaali text jab naam pata nahi.
- `outline()`: saare parts ke liye `number:name` ki list: har section, phir uske paragraphs, phir uske sections isi tarah.

Python mein methods ke naam `add_section`, `add_paragraph` aur `number_of` hain.
