**`Cart` class likho**, ek shopping cart jiska total aur lines kabhi alag baat na kahein, chahe kuch jude, badle, hate ya bahar edit ho.

`Line` class di hui hai: cart ki ek line, jiske khule fields `name`, `price` (ek piece ka) aur `quantity` hain. Is class ko badalna nahi hai.

`Cart()` khaali shuru hota hai. Ek naam ki zyada se zyada ek line hoti hai, aur ek line mein `1` se `20` tak pieces hote hain.

- `add(name, price, quantity)` pieces daalta hai.
  - Naye naam ko aakhir mein nayi line milti hai.
  - Jo naam pehle se hai use `quantity` aur pieces milte hain, aur **`price` poori line ka daam ban jaata hai**, pehle wale pieces ka bhi.
  - Line mein `20` se zyada pieces ho jaayein to call mana hai.
- `change(name, quantity)` line ke pieces set karta hai; daam wahi rehta hai. `0` line ko hata deta hai. Anjaan naam ya `20` se zyada quantity mana hai.
- `remove(name)` line hata deta hai. Anjaan naam mana hai.
- `total()` saari lines par `price * quantity` ka jod deta hai.
- `lines()` `Line` objects ki list deta hai, us kram mein jisme lines bani.

Pehle teen kaam hone par `true` dete hain aur mana hone par `false`. **Mana hui call kuch nahi badalti, daam bhi nahi.** Jo naam hataya gaya aur phir juda, use aakhir mein nayi line milti hai.

**Program us cheez ko edit karta hai jo `lines()` ne di**: wo kisi `Line` ki `quantity` badalta hai aur list ko khaali karta hai. Cart ko pata bhi na chale. Aur cart badle to pehle di hui list bhi na badle.
