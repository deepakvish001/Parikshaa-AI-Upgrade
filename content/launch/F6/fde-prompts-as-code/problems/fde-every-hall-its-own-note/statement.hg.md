Ek hi helpdesk program kai marriage halls ki taraf se jawab deta hai. Har chat se pehle model ko ek system note milta hai jisme us hall ki baatein hoti hain. Ab Kalyan Mahal ki shikayat hai: "Aapka helper hamare guests se kehta hai ki music 22:00 tak chalega. Wo aam rule hai. Humne aisa kabhi nahi kaha."

Baatein do jagah se aati hain: `usual`, jo zyadatar halls ke liye sach hai, aur hall ka apna record. Hall ke apne record mein `None` ka matlab hai ki office ne abhi **tay nahi kiya** ya batana nahi chahta; uski jagah usual baat nahi aani chahiye.

**`note_for(hall_id, halls, usual, order)` likho.** Ye note ko ek text mein lautata hai, lines `\n` se judi hui:

1. `You answer for <name>.`, jisme hall ka apna `name` hai; wo har record mein hota hai.
2. `order` ki har baat ke liye, usi kram mein, ek line `- <fact>: <value>`. Agar hall ke apne record mein wo baat hai to usi ki value chalegi, chahe wo `0`, `False` ya `None` ho. Warna `usual` ki value chalegi, agar wahan hai. `True` ko `yes` likho, `False` ko `no` likho, baaki sab waisa jaisa `str` likhta hai.
3. Jis baat ki value `None` hai, ya jo dono jagah nahi hai, uski aisi line nahi banti. Aisi baatein hon to aakhri line hai `Not known: <facts>. Say that the office will call.`, jisme ye baatein `order` ke kram mein hain, comma aur space se judi hui.

Agar `hall_id` `halls` mein nahi hai to `None` return karo: doosre hall ki baatein dene se achha hai koi note na ho. Jo baatein `order` mein nahi hain wo guests ke liye nahi hain, isliye note mein kabhi nahi aati.
