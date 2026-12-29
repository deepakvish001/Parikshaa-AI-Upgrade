Model se booking request maango, aur galat ho to errors ke saath wapas bhejo, jab tak wo achhi na ho ya calls khatam na hon.

Travel desk ka program galti hone par bas wahi sawaal dobara poochta hai, aur aksar wahi galti phir aati hai.

**`get_request(model, check, message, max_tries)` likho.**

- `model.ask(messages)`: ek call. `messages` dicts ki list hai, `{"role": ..., "content": ...}`. Ye model ki reply text mein lautata hai.
- `check(request)`: ek dict leta hai aur uski errors ki list deta hai, jaise `"travellers: must be a whole number from 1 to 9"`. Request achhi ho to list khaali hai.
- `message`: customer ne kya likha.
- `max_tries`: kitni calls kar sakte ho, pehli ko mila kar.

1. Pehli call mein ek message bhejo: role `user`, content `message`.
2. Reply JSON nahi hai, ya object nahi hai, to errors `["reply: must be one JSON object"]` hain, aur `check` mat bulao. Warna `check` se poocho.
3. Errors hon aur call bachi ho, to **theek teen** messages bhejo:
   - customer ka message pehle jaisa;
   - role `assistant`: model ki pichhli reply, bina badle;
   - role `user`: line `Fix these and send the whole JSON again:`, phir har error ke liye ek line, `- ` aur error, unke kram mein.

Purane jawab chhod do, taaki model unse copy na kare. Wo sirf wahi fields theek karta hai jinka naam tumhari lines mein hai, aur kuch kabhi nahi. Tumhare messages is form mein nahi hain to program ruk jaata hai aur wajah batata hai.

**Return karo** `{"request": request, "errors": []}` dict ke saath, jaise hi koi error na ho. Saari calls khatam ho jaayein to aakhri errors ke saath `{"request": None, "errors": errors}` return karo.
