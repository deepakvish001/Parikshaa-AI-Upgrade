**Har merge request ka jawab print karo, aur aakhir me clubs ki ginti.**

`n` dancers hain, shuru me har ek ka apna club. **Kisi bhi club me kabhi `k` se zyada members nahi ho sakte.** Requests ek-ek karke aati hain. Request `a b` kehti hai ki `a` aur `b` ke clubs ek ho jaayein. Turant jawab do:

- `same`: `a` aur `b` pehle se ek club me hain. Kuch nahi badalta.
- `full`: mile hue club me `k` se zyada members ho jaate. Request refuse hoti hai aur dono clubs waise hi rehte hain.
- `joined`: baaki sab me. Dono clubs ek ho jaate hain.

`hallRequests(n, k, requests)` likho (Python aur C me: `hall_requests`).
