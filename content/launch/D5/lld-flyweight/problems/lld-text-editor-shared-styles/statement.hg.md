**`StylePool` aur `StyledText` classes likho** ek text editor ke liye: text runs ki ek kataar hai, run ek hi style ke letters hain, aur saare texts style objects share karte hain.

Diya hua hai: `Style` mein `name()` hai, `serif/12` jaisa text: font, slash, size. `StyleMaker` mein `make(font, size)` hai, jo naya `Style` deta hai, aur `drop(style)`, jo use free karta hai. Drop hui style ko phir istemal nahi karna hai: tab uska naam `gone` hota hai.

- `StylePool(maker)`: kai texts ek pool share karte hain. `size()` batata hai abhi kitni styles istemal mein hain. Tumhari do classes aapas mein kaise baat karein, ye tum tay karo; maker ko sirf wahi call karti hain.
- `StyledText(pool)` khaali shuru hota hai. Letters `1` se ginte hain.
  - `append(text, font, size)` ant mein letters jodta hai.
  - `format(first, last, font, size)` `first` se `last` tak ke letters ko, dono shaamil, ye style deta hai.
  - `erase(first, last)` in letters ko hatata hai.
  - `runs()` ek list deta hai jisme har run ke liye `letters:style` hota hai, jaise `nama:serif/12`.

`format` aur `erase` true dete hain. Jab `1 ≤ first ≤ last ≤ length` sahi na ho, to wo false dete hain, kuch nahi badalte aur koi style nahi banate.

Har call ke baad ye niyam sahi hote hain:

1. Do padosiyon ki style kabhi ek jaisi nahi hoti: wo **judkar** ek run ban jaate hain. Koi run khaali nahi hota.
2. Istemal mein har font aur size ke liye ek style object hota hai, jise pool ke saare texts share karte hain.
3. Jis style ko kisi bhi text ka koi run ab istemal nahi karta, wo drop hoti hai, ek baar, usi object ke saath jo `make` ne diya tha. Baad ki kisi call mein chahiye ho to wo phir banti hai.
4. Jo style call se pehle aur baad dono mein istemal mein hai, wo us call mein **na drop hoti hai na banti hai**.
