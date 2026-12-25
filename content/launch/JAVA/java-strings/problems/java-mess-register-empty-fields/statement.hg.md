Hostel mess register ki har row ek line ki tarah type hoti hai. Ek **mark** row ke khaanon ko alag karta hai, aur alag wardens alag mark lagate hain: `.` `|` `,` `;` `+` ya `*`. Khaana khaali bhi ho sakta hai.

**`static String[] fields(String row, String mark)` likho.** `row` ke khaane baayen se daayen return karo. `mark` ek character ki String hai aur use saadha wahi character maanna hai. **Har khaali khaana rehna chahiye**, shuru aur ant wale bhi: `m` marks wali row mein bilkul `m + 1` khaane hote hain. Khaali `row` mein ek khaali khaana hota hai.

Har row ke liye program khaanon ki ginti aur phir har khaana `[` `]` ke andar print karta hai.
