**Har `F` event ke liye ab tak sabse zyada calls wala wo contact batao jiska naam type kiye gaye prefix se shuru hota hai.** Do tarah ke events hain:

- `C name`: user ne `name` ko call kiya. Naya naam apni pehli call ke saath contacts me jud jaata hai.
- `F prefix`: user ne `prefix` type kiya.

Kai matching contacts ki calls barabar hon to wo batao jo dictionary order me pehle aata hai. Koi match na ho to `-`.

Function `contactSearch(ops)` likho (Python me: `contact_search`) jo suggestions kram se lautaye. C me ek event sambhalne wala `contact_event` likho.
