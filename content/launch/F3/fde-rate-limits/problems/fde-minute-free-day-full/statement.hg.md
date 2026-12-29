Ek gate banao jo call karne se pehle hi bata de ki text service use legi ya nahi.

Ek district control room nadi chadhne par gaon ke mukhiyaon ko text karta hai. Ek call mein kai texts hote hain, aur call koi limit tode to service poori call refuse kar deti hai. Subah ki ek chetavani refuse hui, "jabki naya din shuru ho chuka tha".

Do limits hain: ghadi ke ek minute mein `per_minute` texts aur ek din mein `per_day` texts. Service ka din **India ki aadhi raat** ko shuru hota hai, jo UTC se 5 ghante 30 minute aage hai: 19,800 second.

**Class `Gate(per_minute, per_day)` likho, ek method `ask(now, n)` ke saath.**

- `now`: UTC ka time, UTC ki ek aadhi raat se seconds mein, pichhle ask se kam kabhi nahi.
- `n`: call mein texts ki ginti.

**Return karo:**

- `{"go": True}` agar dono limits mein saare `n` texts ki jagah hai. Call hoti hai: uske texts dono mein gino.
- `{"go": False, "full": ..., "wait": ...}` warna. Koi text nahi jaata aur kuch nahi gina jaata.

`"full"` tab `"day"` hai jab din mein jagah kam ho, minute mein jagah ho ya na ho; warna `"minute"`. `"wait"` us din ya us minute ke khatam hone tak ke seconds hain.

Refuse hui call ke baad chhoti call phir bhi aa sakti hai.
