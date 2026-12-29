**`fit_rows(rows, start, limit)` likho: lambi list ki utni rows return karo jitni model ke ek reply mein aa jaayein.**

Hotel ke tool ne saaf hone wale saare rooms bhej diye, lambe notes ke saath, aur chat model ki limit se bahar chali gayi. Jaldi ke ek fix ne text ko 4,000 characters ke baad, row ke beech mein, kaat diya, aur phir model ne rooms ki galat ginti batayi.

`rows` poori list hai, har row ek dict hai jisme `"id"` hai. Tumhara hissa index `start` se shuru hota hai. `size(reply)` diya hua hai: wo poore reply ke JSON ke characters ginta hai, saare naam aur brackets ke saath.

1. Pehle texts chhote karo: row ka har text jisme **40 se zyada** characters hain, apne pehle 39 characters aur phir `…` (ek character) ban jaata hai. Jo rows tumhe di gayi hain unhe mat badlo.
2. `start` se kram mein jitni rows aa sakein utni lo, hamesha poori rows. Poore reply ke liye `size(reply) <= limit` hona chahiye.
3. Pehli row bhi na aaye to uski jagah `{"id": its id, "cut": True}` rakho, koi aur row mat lo, aur `"next"` hamesha ki tarah set karo.

**Ye dict return karo:**

`{"rows": [...], "total": the number of all rows, "next": ...}`

`"next"` is hisse ke baad ki pehli row ka index hai, ya `None` agar kuch nahi bacha.
