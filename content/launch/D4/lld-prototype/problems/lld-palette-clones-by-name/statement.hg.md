**`Button`, `Slider` aur `Palette` classes likho**, screens banane wale editor ke liye. User taiyaar widget ko palette mein ek naam se save karta hai aur baad mein jitni copies chahiye utni nikaalta hai.

`Widget` interface diya hua hai: `clone()` usi class ka naya widget usi haalat mein return karta hai, `resize(width)` width badalta hai, aur `show()` ek word return karta hai jo widget ke baare mein batata hai.

- `Button(label, width)`: `show()` `button:label:width` return karta hai.
- `Slider(low, high, width)`: `show()` `slider:low-high:width` return karta hai. Slider `20` se patla kabhi nahi hota: usse kam width, constructor mein ya `resize` mein, `20` ban jaati hai.
- `Palette()` khaali shuru hoti hai:
  - `save(name, widget)` widget ko is naam se rakhta hai, **jaisa wo abhi hai**. Naam pehle se ho to naya widget purane ki jagah le leta hai. Caller apna widget aage istemal karta rehta hai, aur palette ko iska pata nahi chalna chahiye.
  - `create(name)` save ki hui haalat mein naya widget return karta hai, ya `null` agar naam pata nahi. Har call alag object return karti hai.
  - `remove(name)` naam maujood tha to `true` return karta hai, warna `false`. Jo widgets ban chuke hain wo waise hi rehte hain.
  - `names()` save kiye hue naam alphabetical order mein return karta hai.

Program ke paas teesra widget hai, `Stamp`, jo ye bhi yaad rakhta hai ki use kitni baar resize kiya gaya. Wo baaki sab ki tarah save hota hai, isliye `Palette` class na pooche. Do palettes ek saath khuli hain.

Python mein `null` ka matlab `None` hai.
