Kirana order ko kam se kam calls me check karo. Order item codes ki list hai, aur ek code ek se zyada baar aa sakta hai. `in_stock(code)` batata hai ki item shelf par hai ya nahi; `is_loose(code)` batata hai ki item khula bikta hai ya nahi.

**Do functions likho.**
`can_pack(order, in_stock)` tab `True` deta hai jab order me kam se kam ek item ho aur har item stock me ho. Khaali order `False` deta hai.
`needs_bag(order, is_loose)` tab `True` deta hai jab kam se kam ek item khula ho.

Calls mehengi hain. Order ko shuru se dekho, har position ke liye ek baar call karo (dohraya code phir poocha jaata hai), aur **answer pata chalte hi ruk jao**. Program tumhari calls ginta hai aur print karta hai.
