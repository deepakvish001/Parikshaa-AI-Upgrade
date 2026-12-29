Ek marriage hall ke liye system note likho, aam baaton aur hall ke apne record se.

Ek hi helpdesk program kai halls ki taraf se jawab deta hai. Kalyan Mahal ki shikayat hai: "Aapka helper kehta hai ki music 22:00 tak chalega. Wo aam rule hai. Humne aisa kabhi nahi kaha."

**`note_for(hall_id, halls, usual, order)` likho.** `halls` mein har hall ka apna record hai, hamesha `name` ke saath. `usual` mein wo baatein hain jo zyadatar halls ke liye sach hain. `order` guests wali baaton ki list hai. Note mein ye lines hain, `\n` se judi hui:

1. `You answer for <name>.`, hall ke apne `name` ke saath.
2. `order` ki har baat ke liye, usi kram mein, ek line `- <fact>: <value>`.
   - Hall ke apne record mein wo baat hai to usi ki value chalegi, `0`, `False` ya `None` bhi. Warna `usual` ki value chalegi, agar wahan hai.
   - `True` ko `yes` likho, `False` ko `no`, baaki sab waisa jaisa `str` likhta hai.
3. Jis baat ki value `None` hai (office ne **tay nahi kiya**), ya jo dono jagah nahi hai, uski aisi line nahi banti. Aisi baatein hon to aakhri line hai `Not known: <facts>. Say that the office will call.`, jisme ye baatein `order` ke kram mein hain, comma aur space se judi hui.

Jo baatein `order` mein nahi hain wo note mein kabhi nahi aati.

**Note ko ek text mein return karo**, ya `None` agar `hall_id` `halls` mein nahi hai.
