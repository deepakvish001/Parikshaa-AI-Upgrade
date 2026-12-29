**`AttendanceApp` ko aise badlo ki wo apni rows usi store mein rakhe jo use diya jaata hai**, aur `MemoryStore` likho, jo aisa ek store hai.

Editor wali app chalti hai, par har row apne andar hi rakhti hai. Ab office aur gate ko ek hi store baantna hai, aur school ke paas apna ek store hai, `BookStore`.

`AttendanceStore` interface diya hua hai. Ek row matlab ek din aur ek roll number.

- `save(day, roll)` row jodta hai. Ye nahi dekhta ki row pehle se hai ya nahi.
- `has(day, roll)` batata hai ki row hai ya nahi.
- `rolls(day)` us din ke roll numbers deta hai, **kisi bhi kram mein**.

Tumhe likhna hai:

- `MemoryStore()`: store jo khaali shuru hota hai aur rows memory mein rakhta hai. Do stores kabhi rows nahi baantte.
- `AttendanceApp(store)`, teen methods ke saath:
  - `mark(day, roll)`: us din ke liye roll store mein nahi hai to save karke true deta hai. Warna kuch save nahi karta aur false deta hai.
  - `present(day)` batata hai ki store mein us din ke kitne rolls hain.
  - `absent(day, size)` `1` se `size` tak ke wo roll numbers deta hai jo us din present nahi hain, sabse chhota pehle. `size` se upar ke rolls ka yahan koi matlab nahi.

Do apps ek hi store par ho sakti hain, aur gate ka scanner bina kisi app ke store mein likhta hai. Isliye har jawab usi waqt ke store se aana chahiye.
