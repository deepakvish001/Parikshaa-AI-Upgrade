Ek kirana dukaan orders pack karti hai. Order item codes ki list hai, aur ek code ek se zyada baar aa sakta hai. Item shelf par hai ya nahi, ye jaanne ke liye helper store room tak jaata hai: yahi call `in_stock(code)` hai. Item khula bikta hai ya nahi, iske liye helper `is_loose(code)` call karta hai.

**Do functions likho.**
`can_pack(order, in_stock)` tab `True` deta hai jab order mein kam se kam ek item ho aur har item stock mein ho. Khali order `False` deta hai.
`needs_bag(order, is_loose)` tab `True` deta hai jab kam se kam ek item khula ho.

Chakkar mehenge hain. Order ko shuru se dekho, har position ke liye ek baar call karo (dohraya code phir poocha jaata hai), aur **answer pata chalte hi ruk jao**. Program tumhari calls ginta hai aur print karta hai.
