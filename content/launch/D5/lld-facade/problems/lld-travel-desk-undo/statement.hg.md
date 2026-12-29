**`TravelDesk` class likho**, jo ek call se poori trip book kare: train, kamre aur cabs. Kuch na mile to is trip ke liye ab tak jo book hua, sab wapas ho jaata hai.

Ye classes tumhare hisse ke upar di hui hain. `0` return hone ka matlab hai mana, aur tab kuch liya nahi gaya:

- `Trains`: `book(people)` ticket number return karta hai; `cancel(ticket)`.
- `Hotel`: `reserve(rooms)` key number return karta hai; `release(key)`.
- `Cabs`: `send()` **ek** cab bhejta hai aur uska number return karta hai; `callOff(cab)`.

Tumhe `TravelDesk(trains, hotel, cabs)` likhna hai, do methods ke saath:

- `book(people)` is kram mein kaam karta hai:
  1. Trains par ek `book(people)`. Mana ho: jawab `no-train` hai.
  2. Hotel par ek `reserve(rooms)`. Do log ek kamre mein rehte hain; ek bacha to use akela kamra milta hai. Mana ho: `no-room`.
  3. Ek ke baad ek `send()`. Ek cab mein `4` log aate hain, aakhri mein jagah khaali reh sakti hai. Koi bhi cab mana ho: `no-cab`.

  Mana hone ke baad aur kuch nahi poochhte. Is trip ke paas jo hai wo **ulte kram mein** wapas hota hai, jo aakhir mein liya wo pehle, har cheez ek baar. Sab book ho jaaye to `trip-N` return hota hai: is desk ki pehli book hui trip `trip-1`, phir `trip-2`, aur aage. Mana hui trip koi number nahi leti.
- `cancel(trip)` ko number `N` milta hai. Wo us trip ka sab kuch ulte kram mein wapas karta hai aur true return karta hai. Is desk ki aisi trip na ho, ya pehle cancel ho chuki ho, to kuch nahi karta aur false return karta hai. Number dobara kabhi nahi aata.

Do desk, `a` aur `b`, teeno diye hue objects saath istemal karte hain, par har ek apni trips ginta hai. Python mein `callOff` ka naam `call_off` hai.
