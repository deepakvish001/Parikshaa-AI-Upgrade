Ek district control room nadi chadhne par gaon ke mukhiyaon ko text karta hai. Ek call mein kai texts hote hain, aur service ki **do limits** hain: ghadi ke ek minute mein `per_minute` texts aur ek din mein `per_day` texts. Call inme se koi bhi tode to service poori call refuse kar deti hai. Pichhle hafte ek chetavani subah 05:35 par refuse hui, "jabki naya din shuru ho chuka tha". Control room ko service ke aage ek gate chahiye jo call karne se pehle hi jawab jaane.

Service ka din **India ki aadhi raat** ko shuru hota hai. Script time UTC mein ginti hai, aur India 5 ghante 30 minute aage hai: 19,800 second.

**Class `Gate(per_minute, per_day)` likho, ek method `ask(now, n)` ke saath.** `now` UTC ka time hai, UTC ki ek aadhi raat se seconds mein, aur pichhle ask se kam kabhi nahi hota. `n` call mein texts ki ginti hai.

- Agar dono limits mein saare `n` texts ki jagah hai, to call hoti hai. Uske texts dono mein gino, aur `{"go": True}` return karo.
- Warna koi text nahi jaata aur kuch nahi gina jaata. `{"go": False, "full": ..., "wait": ...}` return karo. `"full"` tab `"day"` hai jab din mein jagah kam ho, minute mein jagah ho ya na ho; warna `"minute"`. `"wait"` us din ya us minute ke khatam hone tak ke seconds hain.

Refuse hui call ke baad chhoti call phir bhi aa sakti hai.
