Two pointers tabhi chalta hai jab ek move kisi cheez ko safely bahar kar sake. Ye rahe wo case jab ye nahi ho sakta.

**Unsorted data.** `8 1 7 4` lo, target 11. Ends 8 + 4 = 12 dete hain, bahut bada, to hum 4 hata dete hain. Phir 8 + 7 = 15 7 ko hatata hai, aur 8 + 1 = 9 8 ko. Hum "no pair" bolte hain, par 7 + 4 = 11. Bina sorting ke "bahut bada" baaki elements ke baare me kuch nahi batata. Pehle sort karo, aur zaroorat ho to asli positions saath rakho. Ya hash map use karo: O(n) expected time, positions bachi rehti hain.

**Sum windows me negative numbers.** Same-direction window ka ek chhupa niyam hai: element jodne se jod badhta hai, aur hatane se ghatta hai. Ye tabhi sach hai jab har number 0 ya zyada ho. `4 -7 2 3 1` me sabse lamba block dhoondho jiska jod zyada se zyada 3 ho:

- Window 4 jodti hai. Jod 4 bahut bada hai, to wo 4 hata deti hai.
- Phir wo `-7 2 3 1` tak badhti hai: lambai 4, jod -1.

Par poore array ka jod 4 - 7 + 2 + 3 + 1 = 3 hai, lambai 5 ke saath. Window ne 4 ko bahut jaldi hata diya, -7 ke use kaatne se pehle. Negatives ke saath prefix sums aur koi doosra tareeka use karo.

**Bina kram wali shart.** Two pointers ko ye chahiye: agar `a[l] + a[r]` bahut chhota hai, to `a[l]` kisi bhi chhote partner ke saath bhi chhota hai. "Jod prime hai" jaisi shart me aisa koi kram nahi, to koi move safe nahi.

> **Note:** Two pointers use karne se pehle bolo ki move safe kyun hai. Agar wo vaakya poora nahi kar pa rahe, to idea shayad yahan nahi chalta.
