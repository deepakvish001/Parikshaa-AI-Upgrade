Jab model ki booking request mein galti hoti hai, to travel desk ka program bas wahi sawaal dobara poochta hai. Aksar wahi galti phir aati hai. Insaan isse behtar karega: model ko uska jawab dikhao aur batao usme kya galat hai.

**`get_request(model, check, message, max_tries)` likho.** Tumhe ye diya gaya hai:

- `model.ask(messages)`: ek call. `messages` dicts ki list hai, `{"role": ..., "content": ...}`. Ye model ki reply text mein lautata hai.
- `check(request)`: ek dict leta hai aur uski errors ki list deta hai, jaise `"travellers: must be a whole number from 1 to 9"`. Request achhi ho to list khaali hai.
- `message`: customer ne kya likha. `max_tries`: kitni calls kar sakte ho, pehli ko mila kar.

Aise kaam karo:

1. Pehli call mein ek message bhejo: role `user`, content `message`.
2. Agar reply JSON nahi hai, ya JSON hai par object nahi, to errors ki list `["reply: must be one JSON object"]` hai. Tab `check` mat bulao: wo sirf dict padh sakta hai. Warna `check` se poocho.
3. Errors na hon to dict ke saath `{"request": request, "errors": []}` return karo.
4. Errors hon aur call bachi ho, to **theek teen** messages bhejo: customer ka message pehle jaisa; role `assistant` ke saath model ki pichhli reply, bina badle; aur role `user` ke saath ye text: line `Fix these and send the whole JSON again:`, phir har error ke liye ek line, `- ` aur error, unke kram mein. Purane jawab chhod diye jaate hain, taaki model unse copy na kare.
5. Saari calls khatam ho jaayein to aakhri errors ke saath `{"request": None, "errors": errors}` return karo.

Model sirf wahi fields theek karta hai jinka naam tumhari lines mein hai. Kabhi use ek se zyada koshish lagti hai, aur kuch fields wo kabhi theek nahi karta. Agar tumhare messages is form mein nahi hain to program ruk jaata hai aur wajah batata hai.
