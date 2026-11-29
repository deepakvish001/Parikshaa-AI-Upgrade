Raju bhaiya bus stand ke paas ek medical store chalate hain. Counter ke peeche wali deewar par `n` shelves hain, par wo ek jaisi nahi: ek purani shelf par sirf do boxes aate hain, lambi nayi shelf par saikdon, aur ek shelf aksar **khaali** rehti hai. Har box ka ek medicine code hai.

Jab customer aata hai, pharmacist ek sawaal bolta hai jaise "**shelf 3, box 2**": shelf `s` par left se `p`-th box do. Raju bhaiya ka naya helper abhi shelves nahi jaanta, isliye use ek program chahiye jo har sawaal ka jawab de.

**Har sawaal ke liye kaunsa medicine code hai, ya aisa box hai hi nahi?**

Function `itemAt(shelves, s, p)` likho. Ise saari shelves milti hain (lists ki list, har shelf apni lambai ke saath), ek shelf number `s` aur ek position `p`, dono 1 se gine hue. Ye us box ka code lautata hai, ya -1 agar shelf `s` par `p` se kam boxes hon. Program -1 ke liye `OUT` print karta hai.

- Shelves ki **lambai alag-alag** ho sakti hai, aur koi shelf khaali ho sakti hai.
- `p` shelves ki ginti se bada ho sakta hai; sirf shelf `s` ki lambai maayne rakhti hai.
