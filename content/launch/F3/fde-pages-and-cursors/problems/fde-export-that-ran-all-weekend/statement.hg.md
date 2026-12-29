Friday ko Dutta ji ne museum ke textile catalogue ka export shuru kiya. Monday ko wo tab bhi chal raha tha, aur disk unhi sarees se bhar gayi thi, baar baar. Purane catalogue server ne ek aisa cursor de diya tha jo wo pehle bhi de chuka tha.

**`safe_export(client, most)` likho.** `client.page(cursor)` ek call karta hai aur `{"rows": [...], "next": ...}` lautata hai. Pehli call `None` bhejti hai. `next` agle page ka cursor hai; `null` (Python mein `None`) ka matlab aur koi page nahi. Cursor text ya poora number hota hai, aur `0` bhi baaki cursors jaisa hi hai.

Row ek dict hai jismein `no` aur `title` hain. Har page ke baad ye karo, isi kram mein:

1. Wo rows jodo jinka `no` abhi tumhare paas nahi hai. Kuch rows do baar aati hain; pehli wali rakho.
2. `next` `None` hai to ruko: `"done"`.
3. Ye cursor tum **pehle bhej chuke ho** to ruko: `"loop"`.
4. Tum `most` calls kar chuke ho to ruko: `"limit"`.
5. Warna ye cursor bhejo.

Ek dict return karo jismein `nos` ho, yaani rakhe hue numbers ki list, jis kram mein aaye, aur `ended`, teen mein se ek word. Jo page kuch naya na laaye wo rukne ki wajah nahi hai.

Function ke aas paas ka program server ban jaata hai, aur tumhara return kiya hua aur calls ki ginti print karta hai.
