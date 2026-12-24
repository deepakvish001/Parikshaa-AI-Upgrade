Tum phone ke dialler ka search box bana rahe ho. Usme do tarah ke events aate hain:

- `C name`: user ne `name` ko call kiya. Naya naam apni pehli call ke saath contacts me jud jaata hai.
- `F prefix`: user ne `prefix` type kiya. Ek aisa contact suggest karo jiska naam usse shuru hota hai.

**Har `F` ke liye ab tak sabse zyada calls wala matching contact batao.** Kai contacts ki calls barabar hon to wo batao jo dictionary order me pehle aata hai. Koi match na ho to `-`.

Function `contactSearch(ops)` likho (Python me: `contact_search`) jo suggestions kram se lautaye. C me ek event sambhalne wala `contact_event` likho.
