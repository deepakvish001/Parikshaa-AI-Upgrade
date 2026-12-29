**`BookingDesk` class likho**, jo hall mein jagah book karti hai. Kharab network wala phone ek hi request kai baar bhej sakta hai, isliye har request ki ek key hoti hai, aur ek key sirf ek baar book aur pay karti hai.

`Till` interface diya hua hai: `charge(person, count)` paisa leta hai aur receipt number return karta hai, `1` ya zyada, ya `0` jab payment mana ho jaaye. Ye slow hai.

- `BookingDesk(places, till)`: itni jagah khaali hain.
- `left()`: khaali jagah. Jinka payment abhi chal raha hai wo gayi hui ginti hain.
- `book(key, person, count)`:
  - **Key nayi hai.** `count` se kam jagah khaali hon to `0` return karta hai aur till se nahi poochta. Warna ek baar charge karta hai. Receipt number mile to jagah book ho jaati hain, key rakhi jaati hai, aur wahi number return hota hai. Till `0` return kare to jagah phir khaali hain aur `0` return hota hai.
  - **Key ki booking hai.** Usi insaan aur usi count ke liye wahi receipt number return hota hai, chahe ek bhi jagah khaali na ho. Doosre insaan ya count ke liye `-1`. Aur kuch nahi hota.
  - Jis request ko `0` mila wo kuch nahi chhodti: uski key phir nayi hai, kisi ke liye bhi.

**`book` aur `left` bahut threads se ek saath call ho sakte hain.** Ek hi request ek hi pal mein kai baar aaye to sirf ek booking banti hai aur saari calls uska number return karti hain. Alag keys wali requests till ke paas ek saath ho sakni chahiye. Jitni jagah hain usse zyada kabhi book na hon.
